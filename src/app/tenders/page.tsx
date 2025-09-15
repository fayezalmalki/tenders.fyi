"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Filter, Calendar, Building2, DollarSign, MapPin } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

interface Tender {
  id: string;
  title: string;
  entity: string;
  value: string;
  deadline: string;
  location: string;
  sector: string;
  status: string;
  reference_number?: string;
  tender_url?: string;
  highlighted?: boolean;
  found_keywords?: string;
  remaining_days?: number;
  submission_date?: string;
}

export default function TendersPage() {
  const { t, isRTL } = useLanguage();
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSector, setSelectedSector] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  useEffect(() => {
    fetchTenders();
  }, []);

  const fetchTenders = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/tenders?limit=100');
      const data = await response.json();
      setTenders(data.tenders || []);
    } catch (error) {
      console.error('Error fetching tenders:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredTenders = tenders.filter(tender => {
    const matchesSearch = !searchTerm || 
      tender.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tender.entity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (tender.reference_number && tender.reference_number.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesSector = !selectedSector || tender.sector === selectedSector;
    const matchesLocation = !selectedLocation || tender.location === selectedLocation;
    const matchesStatus = !selectedStatus || tender.status === selectedStatus;
    
    return matchesSearch && matchesSector && matchesLocation && matchesStatus;
  });

  const sectors = [...new Set(tenders.map(t => t.sector))].filter(Boolean);
  const locations = [...new Set(tenders.map(t => t.location))].filter(Boolean);
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-2' : 'space-x-2'}`}>
              <Building2 className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold">tenders.fyi</h1>
            </div>
            <nav className={`hidden md:flex items-center ${isRTL ? 'space-x-reverse space-x-6' : 'space-x-6'}`}>
              <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                {t('nav.home')}
              </Link>
              <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
                {t('nav.dashboard')}
              </Link>
              <LanguageSwitcher />
              <Button variant="outline" size="sm">
                {t('common.subscribe')}
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Page Header */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className={`flex flex-col md:flex-row justify-between items-start md:items-center gap-6 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
            <div className={isRTL ? 'text-right' : 'text-left'}>
              <h2 className="text-3xl font-bold mb-2">{t('tenders.title')}</h2>
              <p className="text-muted-foreground">
                {t('tenders.subtitle')}
              </p>
            </div>
            <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Button variant="outline">
                <Filter className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                {t('tenders.filters')}
              </Button>
              <Button>
                <Search className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                {t('tenders.search')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="px-4 pb-8">
        <div className="container mx-auto max-w-6xl">
          <Card>
            <CardHeader className={isRTL ? 'text-right' : 'text-left'}>
              <CardTitle>{t('tenders.search')} & {t('tenders.filters')}</CardTitle>
              <CardDescription>
                Find tenders that match your business needs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className={`text-sm font-medium mb-2 block ${isRTL ? 'text-right' : 'text-left'}`}>{t('tenders.search')}</label>
                  <Input 
                    placeholder={t('tenders.search_placeholder')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div>
                  <label className={`text-sm font-medium mb-2 block ${isRTL ? 'text-right' : 'text-left'}`}>{t('tenders.sector')}</label>
                  <select
                    value={selectedSector}
                    onChange={(e) => setSelectedSector(e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  >
                    <option value="">{t('tenders.all_sectors')}</option>
                    {sectors.map(sector => (
                      <option key={sector} value={sector}>{sector}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={`text-sm font-medium mb-2 block ${isRTL ? 'text-right' : 'text-left'}`}>{t('tenders.location')}</label>
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  >
                    <option value="">{t('tenders.all_locations')}</option>
                    {locations.map(location => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={`text-sm font-medium mb-2 block ${isRTL ? 'text-right' : 'text-left'}`}>{t('tenders.value_range')}</label>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  >
                    <option value="">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Expired">Expired</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Tenders Table */}
      <section className="px-4 pb-20">
        <div className="container mx-auto max-w-6xl">
          <Card>
            <CardHeader>
              <div className={`flex justify-between items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <CardTitle>{t('tenders.active_tenders')}</CardTitle>
                  <CardDescription>
                    {filteredTenders.length} {t('tenders.tenders_found')}
                  </CardDescription>
                </div>
                <Badge variant="secondary">
                  {t('tenders.last_updated')}: {new Date().toLocaleDateString()}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                  <p className="mt-2 text-muted-foreground">Loading tenders...</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className={isRTL ? 'text-right' : 'text-left'}>{t('tenders.title_col')}</TableHead>
                      <TableHead className={isRTL ? 'text-right' : 'text-left'}>{t('tenders.entity_col')}</TableHead>
                      <TableHead className={isRTL ? 'text-right' : 'text-left'}>{t('tenders.value_col')}</TableHead>
                      <TableHead className={isRTL ? 'text-right' : 'text-left'}>{t('tenders.deadline_col')}</TableHead>
                      <TableHead className={isRTL ? 'text-right' : 'text-left'}>{t('tenders.location_col')}</TableHead>
                      <TableHead className={isRTL ? 'text-right' : 'text-left'}>{t('tenders.sector_col')}</TableHead>
                      <TableHead className={isRTL ? 'text-right' : 'text-left'}>{t('tenders.status_col')}</TableHead>
                      <TableHead className={isRTL ? 'text-right' : 'text-left'}>{t('tenders.actions_col')}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTenders.map((tender) => (
                      <TableRow key={tender.id} className={tender.highlighted ? "bg-yellow-50" : ""}>
                        <TableCell className="font-medium">
                          <div className="max-w-xs">
                            <div className="truncate">{tender.title}</div>
                            {tender.reference_number && (
                              <div className="text-xs text-muted-foreground mt-1">
                                {tender.reference_number}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-2' : 'gap-2'}`}>
                            <Building2 className="h-4 w-4 text-muted-foreground" />
                            {tender.entity}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-2' : 'gap-2'}`}>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                            {tender.value}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-2' : 'gap-2'}`}>
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            {tender.deadline}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-2' : 'gap-2'}`}>
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            {tender.location}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{tender.sector}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={tender.status === 'Active' ? 'default' : 'secondary'}>
                            {tender.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => tender.tender_url && window.open(tender.tender_url, '_blank')}
                          >
                            {t('tenders.view_details')}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
