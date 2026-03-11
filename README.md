# AI-First CRM: HCP Interaction Module

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.10+](https://img.shields.io/badge/python-3.10+-blue.svg)](https://www.python.org/downloads/)
[![React 18+](https://img.shields.io/badge/react-18+-61dafb.svg)](https://reactjs.org/)

An intelligent Customer Relationship Management (CRM) module specifically designed for Pharmaceutical Sales Representatives. It bridges the gap between conversational human interaction and structured data logging using an AI-First approach.

## 🚀 Key Features

- **AI-Driven Conversational Logging**: Log interactions naturally using an AI chat assistant.
- **Agentic Workflow (LangGraph)**: Multi-node orchestration that extracts entities, enhances context from product knowledge bases, and generates actionable sales insights.
- **Smart Entity Extraction**: Automatically Identifies HCP names, hospitals, products discussed, and materials shared from raw text.
- **Sentiment Analysis**: Automated detection of physician sentiment (Positive, Neutral, Negative) for better relationship tracking.
- **Automated Date Parsing**: Converts relative dates (e.g., "yesterday", "next month") into precise calendar dates.
- **Premium Analytics Dashboard**: High-fidelity SVG-based charts for engagement trends and sentiment distribution.
- **Structured Interaction Management**: A reliable, database-backed history of all professional interactions.

## 🛠️ Technology Stack

### Backend
- **Framework**: FastAPI (Asynchronous Python)
- **AI Orchestration**: LangGraph, LangChain
- **LLM**: Groq Cloud (Llama 3.3-70B & Gemma 2-9B)
- **Database**: PostgreSQL (SQLAlchemy ORM)
- **Validation**: Pydantic

### Frontend
- **Framework**: React 18 (Vite)
- **State Management**: Redux Toolkit
- **Styling**: Vanilla CSS (Premium Custom Design)
- **Visualizations**: D3-inspired SVG Charts

## 🏗️ Architecture

The system follows a modern multi-layer "Agentic" architecture:
1. **Frontend**: Captures input via Chat or Structured Form.
2. **Backend Gateway**: Validates requests and routes to the AI Agent.
3. **LangGraph Agent**:
   - **Extract Node**: Parses entities and sentiment.
   - **Enhance Node**: Injects product/physician knowledge from the internal KB.
   - **Insights Node**: Generates strategic "Next Best Actions."
4. **Database**: Persists high-fidelity interaction records.

## 🚦 Getting Started

### Prerequisites
- Python 3.10+
- Node.js (v18+)
- PostgreSQL
- Groq API Key

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/hanikumar0/CRM-HCP.git
   cd CRM-HCP
   ```

2. **Backend Setup**:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```
   *Create a `.env` file in the `backend` folder with your `DATABASE_URL` and `GROQ_API_KEY`.*

3. **Frontend Setup**:
   ```bash
   cd ../frontend
   npm install
   ```

4. **Running the App**:
   - Backend: `uvicorn main:app --reload`
   - Frontend: `npm run dev`

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
Created by [Hanikumar](https://github.com/hanikumar0)
