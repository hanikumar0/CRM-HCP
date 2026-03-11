from typing import TypedDict, Annotated, List, Optional
from langgraph.graph import StateGraph, END
from langchain_groq import ChatGroq
from langchain_core.messages import BaseMessage, HumanMessage, AIMessage, SystemMessage
import os
from dotenv import load_dotenv
import json
import datetime

load_dotenv()

# Define the State for our CRM Agent
class InteractionState(TypedDict):
    messages: List[BaseMessage]
    raw_input: str
    extracted_data: Optional[dict]
    product_info: Optional[str]
    physician_context: Optional[str]
    summary: Optional[str]
    suggestions: Optional[str]
    status: str

# Node 1: Extract Entities using LLM
def extract_entities(state: InteractionState):
    try:
        now = datetime.datetime.now()
        current_date_str = now.strftime("%Y-%m-%d")
        current_time_str = now.strftime("%H:%M")

        llm = ChatGroq(model="llama-3.3-70b-versatile", temperature=0.1)
        system_prompt = f"""
        You are an AI assistant for a Pharma CRM. Your goal is to extract structured meeting information 
        from the user's natural language input.
        CRITICAL CONTEXT: Today's Date is {current_date_str} and current time is {current_time_str}.
        
        Extract the following fields in JSON format:
        - hcp_name: Name of the doctor/HCP.
        - hospital: Location/Hospital name.
        - interaction_type: 'Visit', 'Call', or 'Meeting'.
        - product_discussed: Any pharma product mentioned.
        - notes: Detailed meeting context.
        - interaction_date: The date this interaction occurred (YYYY-MM-DD). If "yesterday", subtract 1 day from {current_date_str}. If not specified, use {current_date_str}.
        - interaction_time: The time of the interaction (HH:MM). If not specified, use {current_time_str}.
        - follow_up_date: The date for next contact (YYYY-MM-DD). CRITICAL: If the user says "in 2 weeks", you MUST calculate the actual date based on {current_date_str} and return it in YYYY-MM-DD format.
        - sentiment: 'Positive', 'Neutral', or 'Negative' (infer from context, default to 'Neutral').
        - materials_shared: Any materials, brochures, or samples shared (or null if none).
        
        If an optional field is missing and has no default, return null. 
        Only return valid JSON. Do not add outside conversation.
        MANDATORY: Return ONLY a single JSON object (one set of curly braces), NOT a list.
        """
        
        response = llm.invoke([
            SystemMessage(content=system_prompt),
            HumanMessage(content=state['raw_input'])
        ])
        
        content = response.content.strip()
        if content.startswith("```json"): content = content[7:]
        elif content.startswith("```"): content = content[3:]
        if content.endswith("```"): content = content[:-3]
        data = json.loads(content.strip())
        
        if isinstance(data, list) and len(data) > 0:
            data = data[0]
            
        return {"extracted_data": data, "status": "extracted"}
    except Exception as e:
        print(f"AI Extraction Error: {e}")
        return {"extracted_data": {}, "status": "error_extracting"}

# Node 2: Specialized Product & HCP Context Tools
def enhance_context(state: InteractionState):
    try:
        llm = ChatGroq(model="llama-3.3-70b-versatile", temperature=0.1)
        extracted = state.get('extracted_data', {})
        product = extracted.get('product_discussed', 'Unknown')
        hcp = extracted.get('hcp_name', 'Unknown')

        # Tool 1: Mock Product Knowledge Base Retrieval
        product_kb = {
            "OncoBoost": "Dosage: 50mg daily. Side effects: Nausea, fatigue. Pricing: $2,400/box. Key Competitor: Tarceva.",
            "CardioFix": "Dosage: 10mg morning/night. Indication: Hypertension. Pricing: $400/month. Target: Cardiac Patients.",
            "SafetyAlpha": "Dosage: 5mg once daily. High safety profile. Side effects: Minimal. Market Access: Tier 1 coverage."
        }
        info = product_kb.get(product, "No specific dosage/pricing data found in KB.")

        # Tool 2: Mock Physician Relationship Context
        hcp_crm_history = {
            "Dr. Alice Smith": "Tier A Physician. High prescriber of OncoBoost. Prefers clinical data over marketing slides.",
            "Dr. Raj": "New lead. Interested in Hypertension. Prefers evening calls.",
            "Dr. Miller": "Skeptical user. Requires high-level safety trials."
        }
        context = hcp_crm_history.get(hcp, "New HCP profile. No historical data available.")

        return {
            "product_info": info, 
            "physician_context": context,
            "status": "context_enhanced"
        }
    except Exception as e:
        print(f"Enhancement Tool Error: {e}")
        return {"status": "error_enhancing"}

# Node 3: Generate Summary and Suggestions (Now uses enhanced context)
def process_insights(state: InteractionState):
    try:
        llm = ChatGroq(model="llama-3.3-70b-versatile", temperature=0.3)
        
        extracted = state.get('extracted_data', {})
        product_info = state.get('product_info', '')
        hcp_context = state.get('physician_context', '')
        notes = extracted.get('notes') if extracted.get('notes') else state['raw_input']
        
        summary_prompt = f"Summarize these pharma sales meeting notes into a single concise line: {notes}"
        
        suggestion_prompt = f"""
        Act as a Senior Sales Strategist. 
        Notes: {notes}
        Product Info (KB): {product_info}
        HCP History: {hcp_context}
        
        Suggest two 'Next Best Actions' for the rep. 
        If Product Info is available, mention specific dosage or pricing in the suggestion.
        If HCP History is available, tailor the suggestion to their preference.
        """
        
        summary = llm.invoke(summary_prompt).content
        suggestions = llm.invoke(suggestion_prompt).content
        return {"summary": summary, "suggestions": suggestions, "status": "completed"}
    except Exception as e:
        print(f"AI Insight Error: {e}")
        return {"summary": "Summary generation failed.", "suggestions": "No suggestions available.", "status": "completed"}

# Build the LangGraph Workflow
workflow = StateGraph(InteractionState)
workflow.add_node("extract", extract_entities)
workflow.add_node("enhance", enhance_context)
workflow.add_node("insights", process_insights)

workflow.set_entry_point("extract")
workflow.add_edge("extract", "enhance")
workflow.add_edge("enhance", "insights")
workflow.add_edge("insights", END)

# Compile the Agent
crm_agent = workflow.compile()

async def process_interaction_chat(user_input: str):
    initial_state = {
        "messages": [],
        "raw_input": user_input,
        "extracted_data": None,
        "product_info": None,
        "physician_context": None,
        "summary": None,
        "suggestions": None,
        "status": "started"
    }
    result = await crm_agent.ainvoke(initial_state)
    return result
