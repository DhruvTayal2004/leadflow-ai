from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import time

app = FastAPI(title="LeadFlow AI Prospecting Service")

class Prospect(BaseModel):
    name: str
    email: str
    company: str
    title: str
    linkedin_url: str

class SearchRequest(BaseModel):
    icp_description: str
    limit: Optional[int] = 10

@app.get("/")
async def root():
    return {"status": "online", "service": "Prospecting Agent"}

@app.post("/search", response_model=List[Prospect])
async def search_leads(request: SearchRequest):
    print(f"🤖 Prospecting Agent searching for: {request.icp_description}")
    time.sleep(1) # Simulate AI thinking
    
    # Mock data for demonstration
    return [
        Prospect(
            name="Alice Johnson",
            email="alice@techcorp.io",
            company="TechCorp",
            title="Founder",
            linkedin_url="https://linkedin.com/in/alicejohnson"
        ),
        Prospect(
            name="Bob Smith",
            email="bob@innovate.ai",
            company="Innovate AI",
            title="CTO",
            linkedin_url="https://linkedin.com/in/bobsmith"
        ),
        Prospect(
            name="Charlie Davis",
            email="charlie@growthscale.com",
            company="GrowthScale",
            title="VP of Sales",
            linkedin_url="https://linkedin.com/in/charliedavis"
        )
    ]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8080)
