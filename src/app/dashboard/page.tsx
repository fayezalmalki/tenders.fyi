"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Search, 
  Play, 
  Square, 
  Download, 
  Settings, 
  TrendingUp, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Building2,
  RefreshCw
} from "lucide-react";
import Link from "next/link";

interface Keyword {
  id: string;
  keyword: string;
  active: boolean;
  results: number;
}

interface ScraperStatus {
  running: boolean;
  lastRun: string;
  totalScraped: number;
  errors: number;
  currentKeywords: string[];
}

interface TenderResult {
  id: string;
  title: string;
  entity: string;
  value: string;
  deadline: string;
  location: string;
  sector: string;
  status: string;
  keywords: string[];
  highlighted: boolean;
  reference_number: string;
  tender_url: string;
}

export default function DashboardPage() {
  const [keywords, setKeywords] = useState<Keyword[]>([
    { id: "1", keyword: "construction", active: true, results: 45 },
    { id: "2", keyword: "IT services", active: true, results: 32 },
    { id: "3", keyword: "healthcare", active: false, results: 28 },
    { id: "4", keyword: "education", active: true, results: 19 },
    { id: "5", keyword: "transportation", active: false, results: 15 }
  ]);
  
  const [newKeyword, setNewKeyword] = useState("");
  const [scraperStatus, setScraperStatus] = useState<ScraperStatus>({
    running: false,
    lastRun: "2025-01-15 10:30:00",
    totalScraped: 1247,
    errors: 3,
    currentKeywords: ["construction", "IT services", "education"]
  });
  
  const [results, setResults] = useState<TenderResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSector, setSelectedSector] = useState("");

  // Mock results data
  useEffect(() => {
    const mockResults: TenderResult[] = [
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
      }
    ];
    setResults(mockResults);
  }, []);

  const addKeyword = () => {
    if (newKeyword.trim()) {
      const keyword: Keyword = {
        id: Date.now().toString(),
        keyword: newKeyword.trim(),
        active: true,
        results: 0
      };
      setKeywords([...keywords, keyword]);
      setNewKeyword("");
    }
  };

  const toggleKeyword = (id: string) => {
    setKeywords(keywords.map(k => 
      k.id === id ? { ...k, active: !k.active } : k
    ));
  };

  const deleteKeyword = (id: string) => {
    setKeywords(keywords.filter(k => k.id !== id));
  };

  const startScraper = async () => {
    setLoading(true);
    setScraperStatus(prev => ({ ...prev, running: true }));
    
    // Simulate scraper running
    setTimeout(() => {
      setScraperStatus(prev => ({
        ...prev,
        running: false,
        lastRun: new Date().toLocaleString(),
        totalScraped: prev.totalScraped + 50
      }));
      setLoading(false);
    }, 3000);
  };

  const stopScraper = () => {
    setScraperStatus(prev => ({ ...prev, running: false }));
    setLoading(false);
  };

  const exportResults = (format: 'csv' | 'json') => {
    const activeKeywords = keywords.filter(k => k.active).map(k => k.keyword);
    const filteredResults = results.filter(result => 
      result.keywords.some(keyword => activeKeywords.includes(keyword))
    );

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

      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `tenders-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } else {
      const jsonContent = JSON.stringify(filteredResults, null, 2);
      const blob = new Blob([jsonContent], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `tenders-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const filteredResults = results.filter(result => {
    const matchesSearch = !searchTerm || 
      result.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      result.entity.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesSector = !selectedSector || result.sector === selectedSector;
    
    const activeKeywords = keywords.filter(k => k.active).map(k => k.keyword);
    const matchesKeywords = result.keywords.some(keyword => activeKeywords.includes(keyword));
    
    return matchesSearch && matchesSector && matchesKeywords;
  });

  const sectors = [...new Set(results.map(r => r.sector))];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Settings className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold">Dashboard</h1>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                Home
              </Link>
              <Link href="/tenders" className="text-muted-foreground hover:text-foreground transition-colors">
                Tenders
              </Link>
              <Button variant="outline" size="sm">
                Settings
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Scraper Status</CardTitle>
              {scraperStatus.running ? (
                <RefreshCw className="h-4 w-4 text-green-500 animate-spin" />
              ) : (
                <CheckCircle className="h-4 w-4 text-gray-500" />
              )}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {scraperStatus.running ? "Running" : "Stopped"}
              </div>
              <p className="text-xs text-muted-foreground">
                Last run: {scraperStatus.lastRun}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Scraped</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{scraperStatus.totalScraped}</div>
              <p className="text-xs text-muted-foreground">
                Tenders collected
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Keywords</CardTitle>
              <Search className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {keywords.filter(k => k.active).length}
              </div>
              <p className="text-xs text-muted-foreground">
                Keywords monitoring
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Errors</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-500">{scraperStatus.errors}</div>
              <p className="text-xs text-muted-foreground">
                Last 24 hours
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Keywords Management */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Keyword Management</CardTitle>
                <CardDescription>
                  Manage keywords for tender monitoring
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Add new keyword..."
                    value={newKeyword}
                    onChange={(e) => setNewKeyword(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addKeyword()}
                  />
                  <Button onClick={addKeyword} size="sm">
                    Add
                  </Button>
                </div>
                
                <div className="space-y-2">
                  {keywords.map((keyword) => (
                    <div key={keyword.id} className="flex items-center justify-between p-2 border rounded">
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={keyword.active}
                          onChange={() => toggleKeyword(keyword.id)}
                          className="rounded"
                        />
                        <span className={keyword.active ? "text-foreground" : "text-muted-foreground"}>
                          {keyword.keyword}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="secondary" className="text-xs">
                          {keyword.results}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteKeyword(keyword.id)}
                          className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                        >
                          ×
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Scraper Controls */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Scraper Controls</CardTitle>
                <CardDescription>
                  Start or stop the tender scraper
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  {!scraperStatus.running ? (
                    <Button 
                      onClick={startScraper} 
                      disabled={loading}
                      className="flex-1"
                    >
                      <Play className="mr-2 h-4 w-4" />
                      Start Scraper
                    </Button>
                  ) : (
                    <Button 
                      onClick={stopScraper} 
                      variant="destructive"
                      className="flex-1"
                    >
                      <Square className="mr-2 h-4 w-4" />
                      Stop Scraper
                    </Button>
                  )}
                </div>
                
                {scraperStatus.running && (
                  <div className="text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      Scraping with keywords: {scraperStatus.currentKeywords.join(", ")}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Scraped Results</CardTitle>
                    <CardDescription>
                      {filteredResults.length} tenders found
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => exportResults('csv')}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      CSV
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => exportResults('json')}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      JSON
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Filters */}
                <div className="flex gap-4 mb-4">
                  <div className="flex-1">
                    <Input
                      placeholder="Search tenders..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="w-48">
                    <select
                      value={selectedSector}
                      onChange={(e) => setSelectedSector(e.target.value)}
                      className="w-full px-3 py-2 border border-input rounded-md bg-background"
                    >
                      <option value="">All Sectors</option>
                      {sectors.map(sector => (
                        <option key={sector} value={sector}>{sector}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Results Table */}
                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Entity</TableHead>
                        <TableHead>Value</TableHead>
                        <TableHead>Deadline</TableHead>
                        <TableHead>Keywords</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredResults.map((result) => (
                        <TableRow key={result.id} className={result.highlighted ? "bg-yellow-50" : ""}>
                          <TableCell className="font-medium">
                            <div className="max-w-xs">
                              <div className="truncate">{result.title}</div>
                              <div className="text-xs text-muted-foreground">
                                {result.reference_number}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Building2 className="h-4 w-4 text-muted-foreground" />
                              {result.entity}
                            </div>
                          </TableCell>
                          <TableCell>{result.value}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              {result.deadline}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-1">
                              {result.keywords.map((keyword, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {keyword}
                                </Badge>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => window.open(result.tender_url, '_blank')}
                            >
                              View
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
