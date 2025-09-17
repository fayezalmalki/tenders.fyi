import { NextResponse } from 'next/server';

// Python API base URL
const PYTHON_API_URL = process.env.PYTHON_API_URL || 'http://localhost:8000';

// Mock data fallback - will be replaced with real data from Python scraper
const mockTenders = [
  {
    id: "1",
    title: "Construction of New Hospital Building",
    entity: "Ministry of Health",
    value: "50,000,000 SAR",
    deadline: "2025-02-15",
    location: "Riyadh",
    sector: "Healthcare",
    status: "Active",
    description: "Construction of a new 200-bed hospital building with modern facilities",
    requirements: "Valid construction license, 5+ years experience",
    contact: "procurement@moh.gov.sa"
  },
  {
    id: "2", 
    title: "IT Infrastructure Upgrade",
    entity: "Ministry of Education",
    value: "15,000,000 SAR",
    deadline: "2025-02-20",
    location: "Jeddah",
    sector: "Technology",
    status: "Active",
    description: "Upgrade of IT infrastructure across 50 schools",
    requirements: "IT certification, 3+ years experience",
    contact: "tenders@moe.gov.sa"
  },
  {
    id: "3",
    title: "Road Maintenance Project",
    entity: "Ministry of Transport",
    value: "25,000,000 SAR", 
    deadline: "2025-02-10",
    location: "Dammam",
    sector: "Infrastructure",
    status: "Active",
    description: "Maintenance and repair of major highways",
    requirements: "Civil engineering license, 10+ years experience",
    contact: "procurement@mot.gov.sa"
  }
];

async function fetchFromPythonAPI(searchParams: URLSearchParams) {
  try {
    const pythonUrl = `${PYTHON_API_URL}/api/tenders?${searchParams.toString()}`;
    const response = await fetch(pythonUrl, {
      next: { revalidate: 300 } // Cache for 5 minutes
    });
    
    if (!response.ok) {
      throw new Error(`Python API responded with status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching from Python API:', error);
    return null;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  
  // Try to fetch from Python API first
  const pythonData = await fetchFromPythonAPI(searchParams);
  
  if (pythonData && pythonData.tenders && pythonData.tenders.length > 0) {
    // Check if we have real data from Python API (has proper structure)
    const firstTender = pythonData.tenders[0];
    const hasRealData = firstTender.tender_name || firstTender.agency_name || firstTender.reference_number;
    const hasValidValues = firstTender.value !== "0 SAR" && firstTender.deadline !== "N/A" && firstTender.title;
    
    if (hasRealData && hasValidValues) {
      // Transform real Python API data to match frontend expectations
      const transformedTenders = pythonData.tenders.map((tender: Record<string, unknown>) => ({
        id: tender.id,
        title: tender.tender_name || tender.title || "Untitled Tender",
        entity: tender.agency_name || tender.entity || "Unknown Agency",
        value: tender.financial_fees ? `${tender.financial_fees} SAR` : (tender.value || "N/A"),
        deadline: tender.last_offer_presentation_date ? 
          new Date(tender.last_offer_presentation_date as string).toLocaleDateString('en-CA') : 
          (tender.deadline || 'N/A'),
        location: tender.branch_name || tender.location || "N/A",
        sector: tender.tender_activity_name || tender.sector || "N/A",
        status: tender.expired ? "Expired" : (tender.status || "Active"),
        description: tender.tender_name || tender.description || "No description available",
        requirements: tender.requirements || "Check tender details",
        contact: tender.contact || "Contact agency directly",
        highlighted: tender.highlighted || false,
        found_keywords: tender.found_keywords || "",
        reference_number: tender.reference_number || "",
        tender_url: tender.tender_id_string ? 
          `https://tenders.etimad.sa/Tender/DetailsForVisitor?STenderId=${tender.tender_id_string}` :
          (tender.tender_url || ""),
        remaining_days: tender.remaining_days || 0,
        submission_date: tender.submition_date ? 
          new Date(tender.submition_date as string).toLocaleDateString('en-CA') : 
          (tender.submission_date || 'N/A')
      }));
      
      return NextResponse.json({
        tenders: transformedTenders,
        total: pythonData.total,
        lastUpdated: pythonData.lastUpdated,
        source: "python"
      });
    }
  }
  
  // Fallback to mock data if Python API is not available or returning bad data
  console.log('Using mock data fallback - Python API not available or returning invalid data');
  
  const search = searchParams.get('search');
  const sector = searchParams.get('sector');
  const location = searchParams.get('location');
  const status = searchParams.get('status');

  let filteredTenders = mockTenders;

  // Apply filters
  if (search) {
    filteredTenders = filteredTenders.filter(tender =>
      tender.title.toLowerCase().includes(search.toLowerCase()) ||
      tender.entity.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (sector) {
    filteredTenders = filteredTenders.filter(tender =>
      tender.sector.toLowerCase() === sector.toLowerCase()
    );
  }

  if (location) {
    filteredTenders = filteredTenders.filter(tender =>
      tender.location.toLowerCase() === location.toLowerCase()
    );
  }

  if (status) {
    filteredTenders = filteredTenders.filter(tender =>
      tender.status.toLowerCase() === status.toLowerCase()
    );
  }

  return NextResponse.json({
    tenders: filteredTenders,
    total: filteredTenders.length,
    lastUpdated: new Date().toISOString(),
    source: "mock"
  });
}

export async function POST(request: Request) {
  // This will be used to create new tenders (from Python scraper)
  const body = await request.json();
  
  // Mock response - will be replaced with actual database integration
  return NextResponse.json({
    message: 'Tender created successfully',
    id: Date.now().toString(),
    ...body
  });
}
