# AI-First CRM – HCP Interaction Module

## System Design Document

---

# 1. Overview

The **AI-First CRM – HCP Interaction Module** is designed to help pharmaceutical sales representatives efficiently log and manage interactions with **Healthcare Professionals (HCPs)**.

The system integrates **conversational AI with traditional CRM workflows**, enabling users to record interactions either via structured forms or natural language chat.

The system leverages **LangGraph agents and Groq LLM models** to process conversational inputs and convert them into structured CRM records.

---

# 2. System Objectives

The system is designed to achieve the following goals:

* Enable quick and accurate logging of HCP interactions
* Reduce manual data entry using AI-driven entity extraction
* Provide intelligent insights and suggestions for sales representatives
* Maintain a searchable and structured interaction database
* Demonstrate scalable architecture for future CRM expansion

---

# 3. High-Level Architecture

The system follows a **multi-layered architecture**.

User Interface
↓
Frontend Layer (React + Redux)
↓
API Gateway (FastAPI)
↓
AI Agent Layer (LangGraph)
↓
LLM Processing (Groq Models)
↓
Database Layer (PostgreSQL)

---

# 4. System Components

## 4.1 Frontend Layer

The frontend provides a user-friendly interface for pharmaceutical representatives to interact with the CRM system.

### Technology

* React
* Redux
* Axios
* Google Inter Font

### Responsibilities

* Render user interface
* Handle user interactions
* Manage application state
* Communicate with backend APIs

### Key Pages

Login Page

Dashboard: Premium visualization layer featuring monthly engagement trends (SVG) and AI-driven sentiment distribution charts.

History View: Searchable ledger with visual sentiment indicators (🟢, 🟡, 🔴) and one-line AI summaries.

---

## 4.2 Backend Layer

The backend is responsible for API management, AI agent orchestration, and database communication.

### Technology

* Python
* FastAPI
* Pydantic
* SQLAlchemy

### Responsibilities

* Handle API requests
* Validate input data
* Process AI agent workflows
* Persist interaction data

---

## 4.3 AI Agent Layer

The AI agent layer is implemented using **LangGraph**.

The LangGraph agent functions as a **decision-making workflow engine** that processes user input and routes it to appropriate tools.

### Responsibilities

* Interpret user intent
* Perform entity extraction
* Route requests to tools
* Manage AI workflow state

---

## 4.4 LLM Processing Layer

The system integrates **Groq-hosted LLM models**.

### Primary Model

gemma2-9b-it

### Optional Model

llama-3.3-70b-versatile

### LLM Responsibilities

* Extract structured data from text
* Summarize interaction notes
* Generate next-step suggestions
* Assist tool decision-making

---

## 4.5 Database Layer

The system uses a relational database for persistent storage.

### Technology

PostgreSQL or MySQL

### Responsibilities

* Store HCP information
* Store interaction records
* Provide query capabilities for history retrieval

---

# 5. Database Design

## HCP Table

| Field          | Type      | Description                  |
| -------------- | --------- | ---------------------------- |
| id             | UUID      | unique identifier            |
| name           | string    | healthcare professional name |
| hospital       | string    | hospital or clinic           |
| specialization | string    | medical specialization       |
| created_at     | timestamp | record creation time         |

---

## Interaction Table

| Field             | Type      | Description                |
| ----------------- | --------- | -------------------------- |
| id                | UUID      | interaction identifier     |
| hcp_name          | string    | associated doctor          |
| hospital          | string    | meeting location           |
| interaction_type  | string    | visit, call, meeting       |
| product_discussed | string    | promoted product           |
| notes             | text      | detailed interaction notes |
| summary           | text      | AI-generated summary       |
| follow_up_date    | date      | scheduled follow-up        |
| sentiment         | string    | positive, neutral, negative |
| materials_shared  | text      | assets provided to HCP     |
| created_at        | timestamp | record creation time       |

---

# 6. API Design

The system exposes REST APIs via FastAPI.

### Create Interaction

POST /api/log-interaction

Description:
Create a new interaction record using structured form data.

---

### Chat Interaction

POST /api/chat-interaction

Description:
Send conversational text to the AI agent for processing.

---

### Edit Interaction

PUT /api/edit-interaction/{id}

Description:
Update an existing interaction record.

---

### Retrieve Interactions

GET /api/interactions

Description:
Fetch stored interaction history.

---

# 7. LangGraph Agent Design

LangGraph manages the AI workflow and tool routing.

### Agent Workflow

User Input
↓
Intent Recognition
↓
LLM Entity Extraction & Sentiment
↓
Context Enhancement (Product/Physician Knowledge)
↓
AI Insights (Summary & Suggestions)
↓
Database Update / Response

---

# 8. LangGraph Tools

The agent operates using five specialized tools.

---

## Tool 1 – Log Interaction

Purpose:

Capture and store new interaction data.

Workflow:

User input
↓
LLM extracts entities
↓
Structured interaction created
↓
Data stored in database

---

## Tool 2 – Edit Interaction

Purpose:

Modify previously recorded interaction details.

Workflow:

User request
↓
Retrieve interaction record
↓
Update specified fields
↓
Save changes

---

## Tool 3 – Summarize Interaction

Purpose:

Generate concise summaries of detailed notes.

Workflow:

Notes input
↓
LLM summarization
↓
Summary stored in database

---

## Tool 4 – Suggest Next Action

Purpose:

Provide AI-driven sales strategy recommendations.

Example suggestions:

* Share clinical trial documents
* Schedule product demonstration
* Arrange follow-up meeting

---

## Tool 5 – Search Interaction History

Purpose:

Retrieve previous interactions with specific healthcare professionals.

Workflow:

User query
↓
Database query
↓
Interaction history returned

---

# 9. Interaction Logging Workflow

## Structured Form Workflow

User fills interaction form
↓
Frontend sends API request
↓
FastAPI validates data
↓
Data stored in database
↓
Response returned to UI

---

## Conversational Chat Workflow

User sends natural language message
↓
Backend forwards message to LangGraph agent
↓
LLM extracts entities
↓
Log Interaction tool saves data
↓
System returns confirmation

---

# 10. Scalability Considerations

Future scalability strategies include:

* Microservice-based architecture
* Message queue for AI tasks
* Distributed database systems
* Load balancing for API services

---

# 11. Security Considerations

Security practices include:

* API authentication
* environment variable storage for API keys
* request validation
* database access control

---

# 12. Error Handling Strategy

Common errors handled:

* Invalid API requests
* AI extraction failures
* database connectivity issues
* malformed interaction data

Fallback mechanisms include:

* user clarification prompts
* manual form input option

---

# 13. Deployment Architecture

### Development

Frontend:

React development server

Backend:

FastAPI with Uvicorn

---

### Production (Future)

Possible deployment options:

* Docker containers
* AWS / Azure cloud infrastructure
* CI/CD pipelines

---

# 14. Monitoring and Observability

Future improvements may include:

* API monitoring
* AI request logging
* usage analytics
* interaction insights dashboard

---

# 15. System Advantages

Key benefits of this architecture:

* AI-assisted CRM workflows
* Reduced manual data entry
* scalable modular architecture
* improved sales productivity

---

# 16. Future Improvements

Potential enhancements include:

* voice interaction logging
* AI meeting preparation assistant
* mobile CRM application
* predictive sales insights
* CRM integration with external systems

---
