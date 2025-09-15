import { NextResponse } from 'next/server';

// Mock results data - in production, this would come from a database
const mockResults = [
  {
    id: "1",
    title: "Construction of New Hospital Building",
    entity: "Ministry of Health",
    value: "50,000,000 SAR",
    deadline: "2025-02-15",
    location: "Riyadh",
    sector: "Healthcare",
    status: "Active",
    keywords: ["construction", "healthcare"],
    highlighted: true,
    reference_number: "MOH-2025-001",
    tender_url: "https://tenders.etimad.sa/Tender/DetailsForVisitor?STenderId=12345"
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
    keywords: ["IT services", "education"],
    highlighted: true,
    reference_number: "MOE-2025-002",
    tender_url: "https://tenders.etimad.sa/Tender/DetailsForVisitor?STenderId=12346"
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
    keywords: ["construction", "transportation"],
    highlighted: false,
    reference_number: "MOT-2025-003",
    tender_url: "https://tenders.etimad.sa/Tender/DetailsForVisitor?STenderId=12347"
  },
  {
    id: "4",
    title: "Educational Software Development",
    entity: "Ministry of Education",
    value: "8,000,000 SAR",
    deadline: "2025-02-25",
    location: "Riyadh",
    sector: "Technology",
    status: "Active",
    keywords: ["IT services", "education"],
    highlighted: true,
    reference_number: "MOE-2025-004",
    tender_url: "https://tenders.etimad.sa/Tender/DetailsForVisitor?STenderId=12348"
  },
  {
    id: "5",
    title: "Medical Equipment Procurement",
    entity: "Ministry of Health",
    value: "12,000,000 SAR",
    deadline: "2025-02-18",
    location: "Jeddah",
    sector: "Healthcare",
    status: "Active",
    keywords: ["healthcare", "equipment"],
    highlighted: false,
    reference_number: "MOH-2025-005",
    tender_url: "https://tenders.etimad.sa/Tender/DetailsForVisitor?STenderId=12349"
  }
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search');
  const sector = searchParams.get('sector');
  const keywords = searchParams.get('keywords');
  const highlighted = searchParams.get('highlighted');
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');

  let filteredResults = [...mockResults];

  // Apply filters
  if (search) {
    filteredResults = filteredResults.filter(result =>
      result.title.toLowerCase().includes(search.toLowerCase()) ||
      result.entity.toLowerCase().includes(search.toLowerCase()) ||
      result.reference_number.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (sector) {
    filteredResults = filteredResults.filter(result =>
      result.sector.toLowerCase() === sector.toLowerCase()
    );
  }

  if (keywords) {
    const keywordList = keywords.split(',').map(k => k.trim().toLowerCase());
    filteredResults = filteredResults.filter(result =>
      result.keywords.some(keyword => 
        keywordList.some(k => keyword.toLowerCase().includes(k))
      )
    );
  }

  if (highlighted === 'true') {
    filteredResults = filteredResults.filter(result => result.highlighted);
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedResults = filteredResults.slice(startIndex, endIndex);

  return NextResponse.json({
    results: paginatedResults,
    total: filteredResults.length,
    page,
    limit,
    totalPages: Math.ceil(filteredResults.length / limit)
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { format, filters } = body;
  
  let filteredResults = [...mockResults];
  
  // Apply filters if provided
  if (filters) {
    if (filters.search) {
      filteredResults = filteredResults.filter(result =>
        result.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        result.entity.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    
    if (filters.sector) {
      filteredResults = filteredResults.filter(result =>
        result.sector === filters.sector
      );
    }
    
    if (filters.keywords && filters.keywords.length > 0) {
      filteredResults = filteredResults.filter(result =>
        result.keywords.some(keyword => filters.keywords.includes(keyword))
      );
    }
  }
  
  if (format === 'csv') {
    const csvContent = [
      ['Title', 'Entity', 'Value', 'Deadline', 'Location', 'Sector', 'Status', 'Keywords', 'Reference Number', 'URL'],
      ...filteredResults.map(result => [
        result.title,
        result.entity,
        result.value,
        result.deadline,
        result.location,
        result.sector,
        result.status,
        result.keywords.join('; '),
        result.reference_number,
        result.tender_url
      ])
    ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    
    return new NextResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="tenders-${new Date().toISOString().split('T')[0]}.csv"`
      }
    });
  }
  
  if (format === 'json') {
    return new NextResponse(JSON.stringify(filteredResults, null, 2), {
      headers: {
        'Content-Type': 'application/json',
        'Content-Disposition': `attachment; filename="tenders-${new Date().toISOString().split('T')[0]}.json"`
      }
    });
  }
  
  return NextResponse.json(
    { error: 'Invalid format. Use "csv" or "json"' },
    { status: 400 }
  );
}
