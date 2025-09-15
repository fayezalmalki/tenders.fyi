import { NextResponse } from 'next/server';

// Mock keywords data - in production, this would come from a database
// eslint-disable-next-line prefer-const
let keywords = [
  { id: "1", keyword: "construction", active: true, results: 45 },
  { id: "2", keyword: "IT services", active: true, results: 32 },
  { id: "3", keyword: "healthcare", active: false, results: 28 },
  { id: "4", keyword: "education", active: true, results: 19 },
  { id: "5", keyword: "transportation", active: false, results: 15 }
];

export async function GET() {
  return NextResponse.json({ keywords });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { keyword } = body;
  
  if (!keyword || typeof keyword !== 'string') {
    return NextResponse.json(
      { error: 'Keyword is required and must be a string' },
      { status: 400 }
    );
  }
  
  const newKeyword = {
    id: Date.now().toString(),
    keyword: keyword.trim(),
    active: true,
    results: 0
  };
  
  keywords.push(newKeyword);
  
  return NextResponse.json({ keyword: newKeyword });
}

export async function PUT(request: Request) {
  const body = await request.json();
  const { id, active } = body;
  
  const keywordIndex = keywords.findIndex(k => k.id === id);
  if (keywordIndex === -1) {
    return NextResponse.json(
      { error: 'Keyword not found' },
      { status: 404 }
    );
  }
  
  keywords[keywordIndex] = { ...keywords[keywordIndex], active };
  
  return NextResponse.json({ keyword: keywords[keywordIndex] });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  
  if (!id) {
    return NextResponse.json(
      { error: 'Keyword ID is required' },
      { status: 400 }
    );
  }
  
  const keywordIndex = keywords.findIndex(k => k.id === id);
  if (keywordIndex === -1) {
    return NextResponse.json(
      { error: 'Keyword not found' },
      { status: 404 }
    );
  }
  
  keywords.splice(keywordIndex, 1);
  
  return NextResponse.json({ message: 'Keyword deleted successfully' });
}
