import { NextResponse } from 'next/server';

// Mock scraper status - in production, this would come from a database or scraper service
let scraperStatus = {
  running: false,
  lastRun: "2025-01-15 10:30:00",
  totalScraped: 1247,
  errors: 3,
  currentKeywords: ["construction", "IT services", "education"]
};

export async function GET() {
  return NextResponse.json({ status: scraperStatus });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { action } = body;
  
  if (action === 'start') {
    if (scraperStatus.running) {
      return NextResponse.json(
        { error: 'Scraper is already running' },
        { status: 400 }
      );
    }
    
    scraperStatus = {
      ...scraperStatus,
      running: true,
      lastRun: new Date().toLocaleString()
    };
    
    // In production, this would trigger the actual scraper
    // For now, we'll simulate it
    setTimeout(() => {
      scraperStatus = {
        ...scraperStatus,
        running: false,
        totalScraped: scraperStatus.totalScraped + Math.floor(Math.random() * 50) + 10
      };
    }, 5000);
    
    return NextResponse.json({ 
      message: 'Scraper started successfully',
      status: scraperStatus 
    });
  }
  
  if (action === 'stop') {
    if (!scraperStatus.running) {
      return NextResponse.json(
        { error: 'Scraper is not running' },
        { status: 400 }
      );
    }
    
    scraperStatus = {
      ...scraperStatus,
      running: false
    };
    
    return NextResponse.json({ 
      message: 'Scraper stopped successfully',
      status: scraperStatus 
    });
  }
  
  return NextResponse.json(
    { error: 'Invalid action. Use "start" or "stop"' },
    { status: 400 }
  );
}
