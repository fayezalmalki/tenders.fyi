import { NextResponse } from 'next/server';

// Python API base URL
const PYTHON_API_URL = process.env.PYTHON_API_URL || 'http://localhost:8000';

async function fetchStatsFromPythonAPI() {
  try {
    const response = await fetch(`${PYTHON_API_URL}/api/stats`, {
      next: { revalidate: 600 } // Cache for 10 minutes
    });
    
    if (!response.ok) {
      throw new Error(`Python API responded with status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching stats from Python API:', error);
    return null;
  }
}

export async function GET() {
  // Try to fetch from Python API first
  const pythonStats = await fetchStatsFromPythonAPI();
  
  // Check if we have real stats data (not mock data)
  const hasRealStats = pythonStats && 
    pythonStats.totalTenders && 
    pythonStats.topAgencies && 
    pythonStats.totalTenders !== 500 && // Not the mock value
    pythonStats.topAgencies[0]?.name !== "Ministry of Health"; // Not mock agency names
  
  if (hasRealStats) {
    return NextResponse.json({
      totalTenders: pythonStats.totalTenders,
      activeTenders: pythonStats.activeTenders,
      highlightedTenders: pythonStats.highlightedTenders,
      expiredTenders: pythonStats.expiredTenders,
      topAgencies: pythonStats.topAgencies,
      topSectors: pythonStats.topSectors,
      lastUpdated: pythonStats.lastUpdated,
      source: "python"
    });
  }
  
  // Fallback to mock stats
  return NextResponse.json({
    totalTenders: 500,
    activeTenders: 450,
    highlightedTenders: 150,
    expiredTenders: 50,
    topAgencies: [
      { name: "Ministry of Health", count: 45 },
      { name: "Ministry of Education", count: 38 },
      { name: "Ministry of Transport", count: 32 },
      { name: "Ministry of Interior", count: 28 },
      { name: "Ministry of Finance", count: 25 }
    ],
    topSectors: [
      { name: "Healthcare", count: 65 },
      { name: "Technology", count: 58 },
      { name: "Infrastructure", count: 52 },
      { name: "Education", count: 48 },
      { name: "Construction", count: 42 }
    ],
    lastUpdated: new Date().toISOString(),
    source: "mock"
  });
}
