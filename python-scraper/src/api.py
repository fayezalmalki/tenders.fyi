from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Any, Optional
import sqlite3
import json
import os
from datetime import datetime
import logging

# Try to import PostgreSQL dependencies
try:
    import psycopg2
    from psycopg2.extras import RealDictCursor
    POSTGRES_AVAILABLE = True
except ImportError:
    POSTGRES_AVAILABLE = False

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Tenders.fyi API",
    description="API for Saudi government tenders from Etimad platform",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000", 
        "https://tenders.fyi",
        "https://tenders-tan.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db_connection():
    """Get database connection - PostgreSQL if available, otherwise SQLite"""
    database_url = os.getenv('DATABASE_URL')
    
    if database_url and POSTGRES_AVAILABLE:
        # Use PostgreSQL
        conn = psycopg2.connect(database_url)
        conn.cursor_factory = RealDictCursor
        return conn
    else:
        # Fallback to SQLite
        return sqlite3.connect("data/tenders.db")

@app.get("/")
async def root():
    """Root endpoint"""
    return {"message": "Tenders.fyi API", "version": "1.0.0"}

@app.get("/api/tenders")
async def get_tenders(
    limit: int = Query(100, ge=1, le=1000),
    offset: int = Query(0, ge=0),
    search: Optional[str] = Query(None),
    sector: Optional[str] = Query(None),
    location: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    highlighted_only: bool = Query(False)
):
    """Get tenders with filtering options"""
    try:
        conn = get_db_connection()
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        
        # Build query
        query = "SELECT * FROM tenders WHERE 1=1"
        params = []
        
        if search:
            query += " AND (tender_name LIKE ? OR agency_name LIKE ?)"
            params.extend([f"%{search}%", f"%{search}%"])
        
        if sector:
            query += " AND tender_activity_name LIKE ?"
            params.append(f"%{sector}%")
        
        if location:
            query += " AND branch_name LIKE ?"
            params.append(f"%{location}%")
        
        if status == "active":
            query += " AND expired = 0"
        elif status == "expired":
            query += " AND expired = 1"
        
        if highlighted_only:
            query += " AND highlighted = 1"
        
        # Add ordering and pagination
        query += " ORDER BY scraped_at DESC LIMIT ? OFFSET ?"
        params.extend([limit, offset])
        
        cursor.execute(query, params)
        rows = cursor.fetchall()
        
        # Get total count
        count_query = query.replace("SELECT *", "SELECT COUNT(*)").split("ORDER BY")[0]
        count_params = params[:-2]  # Remove limit and offset
        cursor.execute(count_query, count_params)
        total = cursor.fetchone()[0]
        
        conn.close()
        
        # Convert to list of dicts
        tenders = [dict(row) for row in rows]
        
        return {
            "tenders": tenders,
            "total": total,
            "limit": limit,
            "offset": offset,
            "lastUpdated": datetime.now().isoformat()
        }
        
    except Exception as e:
        logger.error(f"Error fetching tenders: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@app.get("/api/tenders/{tender_id}")
async def get_tender(tender_id: int):
    """Get a specific tender by ID"""
    try:
        conn = get_db_connection()
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        
        cursor.execute("SELECT * FROM tenders WHERE id = ?", (tender_id,))
        row = cursor.fetchone()
        
        conn.close()
        
        if not row:
            raise HTTPException(status_code=404, detail="Tender not found")
        
        return dict(row)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching tender {tender_id}: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@app.get("/api/stats")
async def get_stats():
    """Get statistics about tenders"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Total tenders
        cursor.execute("SELECT COUNT(*) FROM tenders")
        total_tenders = cursor.fetchone()[0]
        
        # Active tenders
        cursor.execute("SELECT COUNT(*) FROM tenders WHERE expired = 0")
        active_tenders = cursor.fetchone()[0]
        
        # Highlighted tenders
        cursor.execute("SELECT COUNT(*) FROM tenders WHERE highlighted = 1")
        highlighted_tenders = cursor.fetchone()[0]
        
        # Top agencies
        cursor.execute("""
            SELECT agency_name, COUNT(*) as count 
            FROM tenders 
            WHERE agency_name IS NOT NULL 
            GROUP BY agency_name 
            ORDER BY count DESC 
            LIMIT 10
        """)
        top_agencies = [{"name": row[0], "count": row[1]} for row in cursor.fetchall()]
        
        # Top sectors
        cursor.execute("""
            SELECT tender_activity_name, COUNT(*) as count 
            FROM tenders 
            WHERE tender_activity_name IS NOT NULL 
            GROUP BY tender_activity_name 
            ORDER BY count DESC 
            LIMIT 10
        """)
        top_sectors = [{"name": row[0], "count": row[1]} for row in cursor.fetchall()]
        
        conn.close()
        
        return {
            "totalTenders": total_tenders,
            "activeTenders": active_tenders,
            "highlightedTenders": highlighted_tenders,
            "expiredTenders": total_tenders - active_tenders,
            "topAgencies": top_agencies,
            "topSectors": top_sectors,
            "lastUpdated": datetime.now().isoformat()
        }
        
    except Exception as e:
        logger.error(f"Error fetching stats: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT COUNT(*) FROM tenders")
        count = cursor.fetchone()[0]
        conn.close()
        
        return {
            "status": "healthy",
            "database": "connected",
            "tenders_count": count,
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        return {
            "status": "unhealthy",
            "error": str(e),
            "timestamp": datetime.now().isoformat()
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
