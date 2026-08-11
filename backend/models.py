from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from database import Base
import datetime

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    firebase_uid = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    name = Column(String)
    role = Column(String, default="Client")  # Super Admin, Marketing Manager, SEO Specialist, Social Media Manager, Client
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class Campaign(Base):
    __tablename__ = "campaigns"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    platform = Column(String) # Facebook, Google, etc.
    status = Column(String, default="Active")
    budget = Column(Float, default=0.0)
    spent = Column(Float, default=0.0)
    revenue = Column(Float, default=0.0)
    impressions = Column(Integer, default=0)
    clicks = Column(Integer, default=0)
    conversions = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class Lead(Base):
    __tablename__ = "leads"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String)
    phone = Column(String)
    company = Column(String)
    source = Column(String)
    status = Column(String, default="New")
    priority = Column(String, default="Medium")
    notes = Column(Text, nullable=True)
    lead_score = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class AnalyzedCompany(Base):
    __tablename__ = "analyzed_companies"
    
    id = Column(Integer, primary_key=True, index=True)
    company_name = Column(String, index=True)
    website_url = Column(String, nullable=True)
    analysis_data = Column(Text) # Will store the massive JSON report
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
