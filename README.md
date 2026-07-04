# AgentForge

AgentForge is a full-stack AI agent framework designed to build autonomous systems where Large Language Models (LLMs) can reason, use tools, maintain memory, and execute multi-step workflows.

It combines a Python backend for agent orchestration with a React frontend for interactive user experiences.

---

## Features

- Multi-step AI agent workflows
- Agent orchestration and execution
- Graph-based workflow management
- Tool integration support
- Memory-aware reasoning
- Full-stack architecture (Frontend + Backend)

---

## Tech Stack

### Frontend
- React
- TypeScript
- Vite

### Backend
- Python
- FastAPI

### AI / Agent Systems
- LLM Integration
- Agent Workflow Execution
- Tool Calling
- Graph-based Decision Making

---

## Project Structure

```bash
AgentForge/
│
├── backend/
│   ├── agents/          # AI agents
│   ├── graph/           # Workflow / graph logic
│   ├── output/          # Generated outputs
│   ├── utils/           # Helper utilities
│   ├── config.py        # Configuration
│   ├── main.py          # Backend entry point
│   └── requirements.txt
│
├── frontend/
│   ├── src/             # Frontend source code
│   ├── assets/          # Static assets
│   ├── package.json
│   ├── vite.config.ts
│   └── index.html
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/nandhitha-surapaneni/AgentForge.git
cd AgentForge
```

---

# Backend Setup

Move into backend:

```bash
cd backend
```

Create virtual environment:

```bash
python -m venv venv
```

Activate environment:

### macOS/Linux
```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run backend:

```bash
python main.py
```

---

# Frontend Setup

Move into frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run frontend:

```bash
npm run dev
```

---

## Workflow

1. User interacts with frontend  
2. Request is sent to backend  
3. Agent system processes input  
4. Graph logic determines workflow  
5. AI agents perform reasoning  
6. Final output is returned  

---

## Use Cases

- AI Assistants
- Autonomous Agents
- Workflow Automation
- Task Execution Systems
- Agent-based Applications

---

## Future Improvements

- Multi-agent collaboration
- Persistent memory
- Advanced tool integrations
- Deployment support
- Performance optimization
