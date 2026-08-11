from fastapi import FastAPI, Depends, HTTPException, WebSocket, WebSocketDisconnect
from sqlalchemy.orm import Session
from typing import List
from fastapi.middleware.cors import CORSMiddleware
import datetime
import asyncio
import json
import random

import models
import schemas
from database import engine, get_db

import os
import google.generativeai as genai
from pydantic import BaseModel
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize Gemini
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)
    
class AIInsightRequest(BaseModel):
    marketing_data: str

# Create DB tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="MarketMind AI API", version="1.0.0")

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For production, change this to the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to MarketMind AI Backend"}

# --- Campaign Endpoints ---
@app.get("/api/campaigns", response_model=List[schemas.CampaignOut])
def get_campaigns(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    campaigns = db.query(models.Campaign).offset(skip).limit(limit).all()
    return campaigns

@app.post("/api/campaigns", response_model=schemas.CampaignOut)
def create_campaign(campaign: schemas.CampaignCreate, db: Session = Depends(get_db)):
    db_campaign = models.Campaign(**campaign.dict())
    db.add(db_campaign)
    db.commit()
    db.refresh(db_campaign)
    return db_campaign

# --- Lead Endpoints ---
@app.get("/api/leads", response_model=List[schemas.LeadOut])
def get_leads(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    leads = db.query(models.Lead).offset(skip).limit(limit).all()
    return leads

@app.post("/api/leads", response_model=schemas.LeadOut)
def create_lead(lead: schemas.LeadCreate, db: Session = Depends(get_db)):
    db_lead = models.Lead(**lead.dict())
    db.add(db_lead)
    db.commit()
    db.refresh(db_lead)
    return db_lead

# --- AI Insights Endpoint ---
@app.post("/api/ai-insights")
def get_ai_insights(request: AIInsightRequest):
    if not GEMINI_API_KEY:
        raise HTTPException(status_code=500, detail="Gemini API Key is not configured on the server.")
        
    try:
        model = genai.GenerativeModel('gemini-flash-latest')
        prompt = f"""
        You are an expert AI Marketing Analyst. Analyze the following marketing data and provide an executive summary, budget optimization recommendations, audience recommendations, and weak campaign detection. Format as JSON with keys: "executive_summary", "budget_optimization", "audience_recommendation", "weak_campaigns".
        
        Data: {request.marketing_data}
        """
        response = model.generate_content(prompt)
        
        # Try to parse the JSON, or just return the text
        return {"response": response.text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# --- Website Analyzer Endpoints ---
@app.post("/api/analyzer/analyze", response_model=schemas.AnalyzedCompanyOut)
def analyze_company(request: schemas.AnalyzeRequest, db: Session = Depends(get_db)):
    if not GEMINI_API_KEY:
        raise HTTPException(status_code=500, detail="Gemini API Key is not configured on the server.")
        
    try:
        model = genai.GenerativeModel('gemini-flash-latest')
        prompt = f"""
        You are an expert AI Marketing Analyst. The user wants a comprehensive marketing analysis of a company based on the following input (which could be a URL or a Company Name):
        Input: "{request.query}"
        
        Using your extensive knowledge base, simulate a real-time web scrape and analysis of this company. Return a highly detailed JSON object containing the following keys and structure exactly as requested:
        
        {{
            "company_name": "String",
            "website_url": "String",
            "logo_url": "String (estimate a clearbit or placeholder url if unknown)",
            "industry": "String",
            "description": "String",
            "products_services": ["Array of Strings"],
            "target_audience": "String",
            "tech_stack": {{
                "cms": "String",
                "frontend": "String",
                "backend": "String",
                "hosting": "String"
            }},
            "performance_scores": {{
                "mobile_friendly": Integer (0-100),
                "page_speed": Integer (0-100),
                "accessibility": Integer (0-100),
                "seo_score": Integer (0-100)
            }},
            "seo_analysis": {{
                "title_tags": "String (Good/Bad/Warnings)",
                "meta_description": "String",
                "domain_authority": Integer (0-100),
                "backlinks_estimate": "String"
            }},
            "social_media": [
                {{"platform": "String", "followers": "String", "engagement": "String", "frequency": "String"}}
            ],
            "marketing_strategy": {{
                "brand_positioning": "String",
                "unique_selling_prop": "String",
                "lead_gen_strategy": "String",
                "pricing_strategy": "String"
            }},
            "competitors": [
                {{"name": "String", "traffic_share": Integer, "seo_score": Integer, "marketing_score": Integer}}
            ],
            "ai_insights": {{
                "executive_summary": "String",
                "strengths": ["Array"],
                "weaknesses": ["Array"],
                "opportunities": ["Array"],
                "recommendations": ["Array"],
                "overall_health_score": Integer (0-100)
            }},
            "swot": {{
                "strengths": ["Array"],
                "weaknesses": ["Array"],
                "opportunities": ["Array"],
                "threats": ["Array"]
            }},
            "predictions": {{
                "potential_traffic_growth": "String",
                "revenue_growth_potential": "String"
            }},
            "financials": {{
                "currency_unit": "String (e.g., Millions USD, Billions USD)",
                "yearly_data": [
                    {{"year": "String", "revenue": Integer, "profit": Integer}}
                ]
            }}
        }}
        
        Ensure the output is ONLY valid JSON. Do not include markdown formatting blocks like ```json.
        """
        response = model.generate_content(prompt)
        json_data = response.text.strip()
        if json_data.startswith("```json"):
            json_data = json_data[7:-3].strip()
        elif json_data.startswith("```"):
            json_data = json_data[3:-3].strip()
            
        import json
        parsed_data = json.loads(json_data)
        
        # Save to DB
        db_company = models.AnalyzedCompany(
            company_name=parsed_data.get("company_name", request.query),
            website_url=parsed_data.get("website_url", ""),
            analysis_data=json_data
        )
        db.add(db_company)
        db.commit()
        db.refresh(db_company)
        return db_company
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/analyzer/history", response_model=List[schemas.AnalyzedCompanyOut])
def get_analysis_history(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    companies = db.query(models.AnalyzedCompany).order_by(models.AnalyzedCompany.created_at.desc()).offset(skip).limit(limit).all()
    return companies

@app.get("/api/analyzer/history/{id}", response_model=schemas.AnalyzedCompanyOut)
def get_single_analysis(id: int, db: Session = Depends(get_db)):
    company = db.query(models.AnalyzedCompany).filter(models.AnalyzedCompany.id == id).first()
    if not company:
        raise HTTPException(status_code=404, detail="Analysis not found")
    return company

# --- WebSockets Endpoint ---
@app.websocket("/ws/dashboard")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            # Simulate real-time marketing data updates
            live_data = {
                "active_users": random.randint(120, 350),
                "live_conversions": random.randint(0, 5),
                "server_load": random.randint(20, 80),
                "timestamp": datetime.datetime.utcnow().isoformat()
            }
            await websocket.send_text(json.dumps(live_data))
            await asyncio.sleep(3) # Update every 3 seconds
    except WebSocketDisconnect:
        print("Client disconnected from WebSocket")

