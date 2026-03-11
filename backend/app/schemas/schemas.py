from pydantic import BaseModel, UUID4, Field
from datetime import datetime, date
from typing import Optional, List, Union
from pydantic import field_validator

# Basic HCP Schema
class HCPBase(BaseModel):
    name: str = Field(..., description="Name of the healthcare professional")
    hospital: Optional[str] = None
    specialization: Optional[str] = None

class HCPCreate(HCPBase):
    pass

class HCP(HCPBase):
    id: UUID4
    created_at: datetime
    class Config:
        from_attributes = True

# Basic Interaction Schema
class InteractionBase(BaseModel):
    hcp_name: str
    hospital: Optional[str] = None
    interaction_type: str # Visit, Call, Meeting
    product_discussed: Optional[str] = None
    notes: Optional[str] = None
    interaction_date: Optional[date] = None
    interaction_time: Optional[str] = None
    materials_shared: Optional[str] = None
    follow_up_date: Optional[Union[date, str]] = None
    sentiment: Optional[str] = "Neutral" # Added sentiment field

    @field_validator('follow_up_date', 'interaction_date', mode='before')
    @classmethod
    def parse_empty_date(cls, v):
        if v == "":
            return None
        return v

class InteractionCreate(InteractionBase):
    pass

class Interaction(InteractionBase):
    id: UUID4
    summary: Optional[str] = None
    next_step_suggestion: Optional[str] = None
    created_at: datetime
    class Config:
        from_attributes = True

# Response for AI Chat
class ChatResponse(BaseModel):
    status: str
    message: str
    data: Optional[Interaction] = None
    extracted_entities: Optional[dict] = None
