# Automate AI

An AI automation platform where users can chat with AI, automate workflows, and build their own custom AI agents. Built with the MERN stack, LangChain, LangGraph, and the Model Context Protocol (MCP).

## Features

- **AI chat interface:** interactive, real-time conversation with AI
- **Custom AI agents builder:** create your own agents and configure what they can do
- **AI-powered workflows:** automate multi-step tasks using agentic workflows built with LangGraph
- **MCP integration:** connect AI agents to external tools and services through the Model Context Protocol
- **Modern dashboard:** clean, responsive UI built with Shadcn UI
- **State management:** predictable app state across chat, agents, and sessions with Redux Toolkit
- **Subscriptions and payments:** plan-based access with Razorpay payment integration

---

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Redux Toolkit, Shadcn UI, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| AI / Agents | LangChain, LangGraph |
| Tool integration | Model Context Protocol (MCP) |
| Payments | Razorpay |

---

## How It Works

1. The user sends a message or triggers a workflow from the React frontend.
2. The Express backend receives the request and passes it to an agent built with LangChain and LangGraph.
3. The agent decides what to do, calls external tools through MCP when needed, and streams the result back.
4. Chats, agents, and user data are stored in MongoDB.
5. Paid plans unlock more usage, and payments are verified on the server through Razorpay.

---

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- MongoDB (local or MongoDB Atlas)
- An API key for your LLM provider
- A Razorpay account (test mode keys work)

### Installation

```bash
# Clone the repository
git clone https://github.com/aditya16-code/REPO-NAME.git
cd REPO-NAME

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### Environment Variables

Create a `.env` file in the `server` folder. Rename the variables to match your code.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
LLM_API_KEY=your_llm_provider_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CLIENT_URL=http://localhost:5173
```

Create a `.env` file in the `client` folder:

```env
VITE_API_URL=http://localhost:5000
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

### Run the App

```bash
# Terminal 1: backend
cd server
npm run dev

# Terminal 2: frontend
cd client
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## Project Structure

<!-- Adjust this to match your actual folders -->
```
REPO-NAME/
├── client/          # React frontend (Shadcn UI, Redux Toolkit)
│   └── src/
├── server/          # Express backend
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   └── agents/      # LangChain / LangGraph agents and MCP setup
└── README.md
```

---

## What I Learned

- Integrating AI into a full-stack MERN application
- Building agents and stateful workflows with LangChain and LangGraph
- Using MCP so AI agents can interact with external tools
- Managing complex application state with Redux Toolkit
- Integrating a payment gateway and verifying payments securely on the server

---

## Future Improvements

- More MCP tools and agent templates
- Usage analytics for each agent
- Team workspaces and shared agents

---

## Author

**Aditya Agarwal**
GitHub: [@aditya16-code](https://github.com/aditya16-code)

---

## License

This project is licensed under the MIT License.
