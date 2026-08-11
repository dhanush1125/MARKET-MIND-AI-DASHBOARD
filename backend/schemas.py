from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

# User Schemas
class UserBase(BaseModel):
    email: str
    name: str
    role: str

class UserCreate(UserBase):
    firebase_uid: str

class UserOut(UserBase):
    id: int
    created_at: datetime
    class Config:
        orm_mode = True

# Campaign Schemas
class CampaignBase(BaseModel):
    name: str
    platform: str
    status: str
    budget: float
    spent: float
    revenue: float
    impressions: int
    clicks: int
    conversions: int

class CampaignCreate(CampaignBase):
    pass

class CampaignOut(CampaignBase):
    id: int
    created_at: datetime
    class Config:
        orm_mode = True

# Lead Schemas
class LeadBase(BaseModel):
    name: str
    email: str
    phone: str
    company: str
    source: str
    status: str
    priority: str
    notes: Optional[str] = None
    lead_score: int

class LeadCreate(LeadBase):
    pass

class LeadOut(LeadBase):
    id: int
    created_at: datetime
    class Config:
        orm_mode = True

# Analyzer Schemas
class AnalyzeRequest(BaseModel):
    query: str  # URL or Company Name

class AnalyzedCompanyBase(BaseModel):
    company_name: str
    website_url: Optional[str] = None
    analysis_data: str

class AnalyzedCompanyCreate(AnalyzedCompanyBase):
    pass

class AnalyzedCompanyOut(AnalyzedCompanyBase):
    id: int
    created_at: datetime
    class Config:
        orm_mode = True
