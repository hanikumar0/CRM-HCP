from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models.models import Interaction as InteractionModel
from app.schemas.schemas import InteractionCreate, Interaction, ChatResponse
from app.agents.agent import process_interaction_chat
from typing import List

router = APIRouter()

# Create Interaction via Structured Form
@router.post("/log-interaction", response_model=Interaction)
def log_interaction(interaction: InteractionCreate, db: Session = Depends(get_db)):
    db_interaction = InteractionModel(**interaction.dict())
    db.add(db_interaction)
    db.commit()
    db.refresh(db_interaction)
    return db_interaction

# Create Interaction via AI Chat
@router.post("/chat-interaction", response_model=ChatResponse)
async def chat_interaction(payload: dict, db: Session = Depends(get_db)):
    user_input = payload.get("message")
    if not user_input:
        raise HTTPException(status_code=400, detail="Message is required")
    
    # Process through LangGraph Agent
    agent_result = await process_interaction_chat(user_input)
    
    if agent_result['status'] == 'completed':
        data = agent_result.get('extracted_data', {})
        if not isinstance(data, dict):
            print(f"Warning: agent returned non-dict data: {data}")
            data = {}
            
        # Save extracted interaction to DB
        db_interaction = InteractionModel(
            hcp_name=data.get('hcp_name') or 'Unknown Doctor',
            hospital=data.get('hospital'),
            interaction_type=data.get('interaction_type') or 'Visit',
            product_discussed=data.get('product_discussed'),
            notes=data.get('notes') or user_input,
            summary=agent_result.get('summary'),
            next_step_suggestion=agent_result.get('suggestions'),
            sentiment=data.get('sentiment') or 'Neutral'
        )

        # Robust Date Parsing for strings like 'in 2 weeks' or '2025-05-10'
        import re
        def safe_date(date_str):
            if not date_str: return None
            # Only accept exactly YYYY-MM-DD
            if re.match(r'^\d{4}-\d{2}-\d{2}$', str(date_str)):
                return date_str
            return None # Skip anything else to avoid DB crash

        db_interaction.interaction_date = safe_date(data.get('interaction_date'))
        db_interaction.follow_up_date = safe_date(data.get('follow_up_date'))
        db_interaction.interaction_time = data.get('interaction_time')

        db.add(db_interaction)
        db.commit()
        db.refresh(db_interaction)
        
        return ChatResponse(
            status="success",
            message="Interaction logged via AI successfully",
            data=db_interaction,
            extracted_entities=data
        )
    else:
        return ChatResponse(status="error", message="Failed to process text")

# Get Interaction History
@router.get("/interactions", response_model=List[Interaction])
def get_interactions(db: Session = Depends(get_db)):
    return db.query(InteractionModel).all()
