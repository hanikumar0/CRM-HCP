# AI-First CRM – HCP Interaction Module

## MVP Technical Documentation

---

# 1. Introduction

This document describes the **technical architecture and implementation plan** for the **Minimum Viable Product (MVP)** of the AI-First CRM system focused on the **Healthcare Professional (HCP) Interaction Module**.

The MVP aims to demonstrate how pharmaceutical sales representatives can **log, manage, and analyze interactions with Healthcare Professionals using AI-powered workflows**.

The system integrates:

* **React + Redux frontend**
* **FastAPI backend**
* **LangGraph AI agent orchestration**
* **Groq LLM models**
* **PostgreSQL database**

The MVP will focus on the **Log Interaction Screen** and AI-driven interaction processing.

---

# 2. MVP Scope

The MVP will include the following core capabilities:

### Included Features

1. Structured interaction logging form
2. Conversational chat interface for logging interactions
3. LangGraph AI agent for workflow orchestration
4. LLM-based entity extraction and summarization
5. Interaction editing functionality
6. Interaction history retrieval
* Premium Analytics Dashboards (SVG Engagement Trends & Sentiment Ring)
* Mobile application (Planned)
* Voice interaction logging (Planned)
* CRM integrations with external platforms
* Multi-tenant architecture

---

# 3. High-Level Architecture

The system follows a **modern AI-enabled service architecture**.

User Interface
↓
Frontend Application (React + Redux)
↓
API Layer (FastAPI)
↓
AI Agent Layer (LangGraph)
↓
LLM Processing (Groq Models)
↓
Database Layer (PostgreSQL)

---

# 4. Technology Stack

## Frontend

| Technology        | Purpose           |
| ----------------- | ----------------- |
| React             | UI framework      |
| Redux             | State management  |
| Axios             | API communication |
| Google Inter Font | UI typography     |

Responsibilities:

* User interface rendering
* Form submission
* Chat interaction interface
* Interaction history display

---

## Backend

| Technology | Purpose            |
| ---------- | ------------------ |
| Python     | Backend language   |
| FastAPI    | API framework      |
| Pydantic   | Request validation |
| SQLAlchemy | ORM for database   |

Responsibilities:

* API endpoints
* request validation
* AI agent orchestration
* database interaction

---

## AI Layer

| Technology | Purpose                   |
| ---------- | ------------------------- |
| LangGraph  | AI workflow orchestration |
| LangChain  | LLM interaction utilities |
| Groq API   | LLM inference             |

LLM Models:

* gemma2-9b-it (primary)
* llama-3.3-70b-versatile (optional)

Responsibilities:

* entity extraction & sentiment analysis
* context enhancement (Product/HCP Knowledge)
* summarization
* tool routing
* AI suggestions

---

## Database

| Technology | Purpose                 |
| ---------- | ----------------------- |
| PostgreSQL | relational data storage |
| SQLAlchemy | ORM access              |

Responsibilities:

* store HCP records
* store interaction logs
* retrieve interaction history

---

# 5. System Components

## 5.1 Frontend Layer

The frontend provides the user interface for pharmaceutical sales representatives.

### Key Pages

Login Page

Dashboard

Log Interaction Screen

Interaction History

### Log Interaction Screen

This is the primary feature of the MVP.

Two modes are supported:

1. Structured Form Input
2. Conversational AI Chat

---

## 5.2 Backend API Layer

The FastAPI backend exposes REST APIs used by the frontend.

### Core Endpoints

POST /api/log-interaction
Creates a new interaction record from structured form data.

POST /api/chat-interaction
Processes conversational input using the LangGraph agent.

PUT /api/edit-interaction/{id}
Updates an existing interaction record.

GET /api/interactions
Retrieves stored interaction history.

---

# 6. AI Agent Architecture

The system uses **LangGraph** to manage AI workflows.

The LangGraph agent acts as a **controller that interprets user intent and routes actions to appropriate tools**.

### Agent Workflow

User Input
↓
Intent Detection
↓
LLM Entity Extraction
↓
Tool Selection
↓
Tool Execution
↓
Database Update or Response

---

# 7. LangGraph Tools

The LangGraph agent will operate using five specialized tools.

---

## Tool 1 – Log Interaction

Purpose:

Capture and store interaction data.

Workflow:

User provides interaction description
↓
LLM extracts structured fields
↓
Data stored in interaction database

Extracted fields:

* HCP Name
* Hospital
* Interaction Type
* Product Discussed
* Notes
* Follow-up Date

---

## Tool 2 – Edit Interaction

Purpose:

Modify previously logged interactions.

Workflow:

User requests modification
↓
System retrieves interaction record
↓
Updated fields applied
↓
Database updated

---

## Tool 3 – Summarize Interaction

Purpose:

Generate concise summaries from long notes.

Workflow:

Notes input
↓
LLM summarization
↓
Short summary stored in database

---

## Tool 4 – Suggest Next Action

Purpose:

Provide AI-driven sales recommendations.

Example outputs:

* Share clinical trial documentation
* Schedule follow-up meeting
* Send product brochure

---

## Tool 5 – Search Interaction History

Purpose:

Retrieve previous interactions for specific HCPs.

Workflow:

User query
↓
Database query
↓
Results returned to user interface

---

# 8. Data Model

## HCP Table

| Field          | Type      | Description            |
| -------------- | --------- | ---------------------- |
| id             | UUID      | unique identifier      |
| name           | string    | doctor name            |
| hospital       | string    | hospital or clinic     |
| specialization | string    | medical specialization |
| created_at     | timestamp | record creation time   |

---

## Interaction Table

| Field             | Type      | Description            |
| ----------------- | --------- | ---------------------- |
| id                | UUID      | interaction identifier |
| hcp_name          | string    | associated HCP         |
| hospital          | string    | meeting location       |
| interaction_type  | string    | visit, call, meeting   |
| product_discussed | string    | promoted product       |
| notes             | text      | detailed notes         |
| summary           | text      | AI-generated summary   |
| follow_up_date    | date      | scheduled follow-up    |
| sentiment         | string    | positive, neutral, negative |
| materials_shared  | text      | assets provided to HCP     |
| created_at        | timestamp | record creation time   |

---

# 9. Data Flow

### Structured Form Flow

User submits form
↓
Frontend sends API request
↓
FastAPI validates request
↓
Data stored in database
↓
Response returned to UI

---

### Conversational Chat Flow

User sends chat message
↓
FastAPI receives message
↓
LangGraph agent processes request
↓
LLM extracts structured data
↓
Log Interaction tool stores data
↓
Response returned to UI

---

# 10. Security Considerations

* Environment variables for API keys
* Secure API endpoints
* Input validation
* Database access protection

---

# 11. Performance Considerations

* Minimize LLM calls
* Cache frequent queries
* Use indexed database fields
* Async FastAPI endpoints

---

# 12. Deployment Strategy

### Development Environment

Frontend:

React development server

Backend:

FastAPI using Uvicorn

### Production (Future)

Possible deployment platforms:

* AWS
* Render
* Railway
* Docker container deployment

---

# 13. Testing Strategy

Testing will include:

* API endpoint testing
* database CRUD operations
* LangGraph tool execution
* UI interaction testing

---

# 14. Observability

Future improvements may include:

* API request logging
* interaction analytics
* AI usage monitoring

---

# 15. Future Enhancements

Potential features for future releases:

* Voice-based interaction logging
* Advanced AI sales insights
* mobile application
* CRM analytics dashboard
* integration with pharmaceutical sales systems

---

# 16. MVP Success Criteria

The MVP will be considered successful if:

* Users can log interactions through both form and chat interfaces.
* LangGraph tools execute correctly.
* AI can extract structured interaction data from text.
* Interaction records are successfully stored and retrieved.

---
