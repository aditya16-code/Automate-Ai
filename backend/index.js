// Must be the first import so env vars are loaded before any other module reads them.
// Silence the "injected env (0)" log by setting DOTENV_CONFIG_QUIET=true on Render.
import "dotenv/config";

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import agentRouter from "./routes/agent.routes.js";
import agentChatRouter from "./routes/agentChat.routes.js";
import chatRouter from "./routes/chat.routes.js";
import integrationRouter from "./routes/integration.route.js";
import paymentRouter from "./routes/payment.routes.js";

const app = express();
const PORT = process.env.PORT || 5000;
const isProd = process.env.NODE_ENV === "production";

// Render runs behind a proxy; required for secure cookies to work.
app.set("trust proxy", 1);

// CLIENT_URL can hold one origin or several, comma-separated.
// Trailing slashes are stripped because browsers never send them in the Origin header.
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((url) => url.trim().replace(/\/+$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser clients (Postman, curl, server-to-server) with no Origin header
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

// If you use Razorpay webhooks, mount the raw-body route BEFORE express.json(), e.g.:
// app.post(
//   "/api/payment/webhook",
//   express.raw({ type: "application/json" }),
//   razorpayWebhookHandler
// );

app.use(express.json({ limit: "2mb" }));
app.use(cookieParser());

// Root + health routes (use /health as Render's Health Check Path)
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "AutoMate AI API is running" });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", uptime: process.uptime() });
});

// API routes
app.use("/api/auth", authRouter);
app.use("/api/agents", agentRouter);
app.use("/api/agent-chat", agentChatRouter);
app.use("/api/chat", chatRouter);
app.use("/api/integrations", integrationRouter);
app.use("/api/payment", paymentRouter);

// 404 handler for unknown routes (must come after all routes)
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
});

// Global error handler (must be last)
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.message);
  const status = err.status || (err.message?.startsWith("CORS") ? 403 : 500);
  res.status(status).json({
    success: false,
    message: isProd && status === 500 ? "Internal server error" : err.message,
  });
});

const server = app.listen(PORT, () => {
  console.log(`AutoMate AI API running at ${PORT}`);

  connectDB().catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });
});

// Graceful shutdown (Render sends SIGTERM on redeploys)
process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down...");
  server.close(() => process.exit(0));
});

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled promise rejection:", reason);
});