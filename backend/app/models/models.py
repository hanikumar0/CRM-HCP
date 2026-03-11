import uuid
from sqlalchemy import Column, String, DateTime, Text, Date, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.sql import func

Base = declarative_base()

class HCP(Base):
    __tablename__ = "hcp"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String, index=True, nullable=False)
    hospital = Column(String, index=True)
    specialization = Column(String)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    hcp_name = Column(String, nullable=False)
    hospital = Column(String)
    interaction_type = Column(String) # Visit, Call, Meeting
    product_discussed = Column(String)
    notes = Column(Text)
    interaction_date = Column(Date) # Added field
    interaction_time = Column(String) # Added field
    materials_shared = Column(Text) # Added field
    summary = Column(Text) # AI-Generated Summary
    next_step_suggestion = Column(Text) # AI-Generated Suggestion
    follow_up_date = Column(Date)
    sentiment = Column(String, default="Neutral") # Added sentiment field
    created_at = Column(DateTime(timezone=True), server_default=func.now())
