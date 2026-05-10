# Mini MCP Agent System

A beginner-friendly implementation of an MCP-style (Model Context Protocol) AI agent system using Node.js.

This project demonstrates:
- tool-based architecture
- client/server communication
- memory systems
- multi-step execution
- AI-agent style workflows

---

# Features

## MCP-style Tool Server
Implemented tools:
- saveNote
- readNote
- listNotes
- deleteNote
- searchNotes
- updateMemory
- executePlan

---

# Architecture

User → Client Agent → MCP Server → Tools → File System

---

# Technologies Used

- Node.js
- JavaScript
- File System API
- JSON-based messaging

---

# How It Works

The system is divided into two layers:

## 1. MCP Server (`server.js`)
Handles:
- tool execution
- note management
- memory storage
- workflow execution

## 2. Client Agent (`client.js`)
Handles:
- user interaction
- tool request generation
- communication with server

---

# Example Commands

```bash
save note ai MCP connects AI with tools
```

```bash
read note ai
```

```bash
list notes
```

---

# Learning Goals

This project was built to understand:
- how AI agents work
- MCP-style architectures
- tool execution systems
- client/server protocols
- memory systems

---

# Future Improvements

- Real OpenAI integration
- Proper MCP SDK support
- VS Code extension integration
- Vector database memory
- Autonomous planning

---

# Run Project

Install dependencies:

```bash
npm install
```

Start server:

```bash
node server.js
```

Start client:

```bash
node client.js
```