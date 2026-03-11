from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models.models import HCP as HCPModel
from app.schemas.schemas import HCPCreate, HCP
from typing import List

router = APIRouter()

@router.post("/hcp", response_model=HCP)
def create_hcp(hcp: HCPCreate, db: Session = Depends(get_db)):
    db_hcp = HCPModel(**hcp.dict())
    db.add(db_hcp)
    db.commit()
    db.refresh(db_hcp)
    return db_hcp

@router.get("/hcp", response_model=List[HCP])
def get_hcps(db: Session = Depends(get_db)):
    return db.query(HCPModel).all()
