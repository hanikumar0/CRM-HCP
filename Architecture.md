# AI-First CRM – HCP Interaction Module
## System Architecture Documentation

---

# 1. Introduction
The **AI-First CRM HCP Module** is a specialized Customer Relationship Management system designed for pharmaceutical sales representatives. Its core innovation lies in the integration of **Conversational AI** with traditional CRM workflows, allowing representatives to log and manage interactions with Healthcare Professionals (HCPs) through both structured forms and natural language chat.

---

# 2. High-Level Architecture
The system follows a modern, decoupled **multi-layer architecture** to ensure scalability, maintainability, and efficient AI orchestration.

```mermaid
graph TD
    User((User)) -->|Interacts| Frontend[Frontend Layer: React + Redux]
    Frontend -->|REST API| Backend[Backend Layer: FastAPI]
    Backend -->|Orchestrates| AIAgent[AI Agent Layer: LangGraph]
    AIAgent -->|Inference| LLM[LLM Layer: Groq - Gemma2/Llama3]
    AIAgent -->|Storage/Retrieval| DB[(Database Layer: PostgreSQL)]
    Backend -->|Direct CRUD| DB
```

---

# 3. Layered Components

## 3.1 Frontend Layer (Web Interface)
The frontend provides a responsive and intuitive interface for field representatives.
- **Technology Stack:** React, Redux (State Management), Axios (API Communication), Google Inter Font.
- **Key Modules:**
  - **Interaction Logger:** Dual-mode logging (Tabbed interface for Form/Chat).
  - **Dashboard:** Premium visualization layer featuring monthly engagement trends (SVG) and AI-driven sentiment distribution charts.
  - **History View:** Searchable ledger with visual sentiment indicators (🟢, 🟡, 🔴) and one-line AI summaries.

## 3.2 Backend Layer (API Gateway)
A high-performance asynchronous API layer built with Python.
- **Technology Stack:** FastAPI, Pydantic (Data Validation), SQLAlchemy (ORM).
- **Responsibilities:**
  - Standard RESTful CRUD operations.
  - Routing conversational inputs to the AI Agent.
  - Authentication and request validation.

## 3.3 AI Agent Layer (LangGraph)
The "brain" of the system, using **LangGraph** to manage complex, stateful workflows.
- **Technology Stack:** LangGraph, LangChain.
- **Workflow Engine:**
  - **Intent Recognition:** Determines if the user wants to log, edit, or search.
  - **Entity Extraction:** Uses LLMs to pull structured data (HCP Name, Product, Date) and **HCP Sentiment**.
  - **Context Enhancement (New):** A specialized node that queries internal Knowledge Bases for product dosage/pricing and physician history.
  - **Actionable Insights:** A Senior Strategist node that combines extraction + context to suggest "Next Best Actions."

## 3.4 LLM Processing Layer
Provides the underlying intelligence for natural language understanding.
- **Technology Stack:** Groq Cloud API.
- **Models:**
  - `gemma2-9b-it` (Primary model for extraction and summarization).
  - `llama-3.3-70b-versatile` (Fallback for complex reasoning).

## 3.5 Database Layer (Persistence)
A relational database for structured storage of CRM records.
- **Technology Stack:** PostgreSQL (Primary) / MySQL.
- **Core Entities:**
  - **HCP Table:** Stores doctor details (Name, Hospital, Specialization).
  - **Interaction Table:** Stores meeting logs (HCP Name, Interaction Type, Product, Notes, AI-Summary, Follow-up Date, **Sentiment**, **Materials Shared**).

---

# 4. Specialized AI Tools
The LangGraph agent utilizes a suite of tools to perform specific CRM actions:

1.  **Log Tool:** Extracts data from text and creates new interaction records.
2.  **Edit Tool:** Updates existing records based on natural language instructions.
3.  **Summarize Tool:** Condenses long interaction notes into concise bullet points.
4.  **Suggest Tool:** Analyzes notes to recommend the "Next Best Action" for the sales rep.
5.  **Search Tool:** Retrieves historical interactions using flexible queries.

---

# 5. Core Workflows

### 5.1 Conversational Logging Flow
1. User enters: *"Visited Dr. Smith at City Clinic today, discussed X-Drug, follow up in 2 weeks."*
2. **FastAPI** receives the string and sends it to the **LangGraph Agent**.
3. **LLM** extracts: `hcp="Dr. Smith"`, `hospital="City Clinic"`, `product="X-Drug"`, `follow_up="2 weeks"`.
4. **Log Tool** persists the data to **PostgreSQL**.
5. System returns a confirmation and an AI-generated summary to the **Frontend**.

### 5.2 Structured Form Flow
1. User fills out fields in the **React** form.
2. **FastAPI** validates the data using **Pydantic**.
3. **SQLAlchemy** saves the record directly to the database.
4. UI updates the dashboard stats.

---

# 6. Technical Specifications

| Feature | Specification |
| :--- | :--- |
| **API Architecture** | RESTful (FastAPI) |
| **Authentication** | Token-based (JWT) |
| **State Management** | Redux Toolkit |
| **Database Migrations** | Alembic (Recommended) |
| **AI Orchestration** | LangGraph State Machine |
| **Deployment** | Dockerized Containers (FastAPI + Uvicorn) |

---

# 7. Future Architectural Roadmap
- **Voice Integration:** Adding a Speech-to-Text (STT) layer before the AI Agent.
- **Offline Support:** Local storage synchronization for field representatives in low-connectivity areas.
- **Multi-Tenant Support:** Isolation of data for different pharmaceutical companies.
- **Advanced Analytics:** Vector database integration (e.g., Pinecone) for semantic search across years of interaction history.
