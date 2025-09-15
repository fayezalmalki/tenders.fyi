"use client";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, FileText, TrendingUp, Clock, Building2 } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export default function Home() {
  const { t, isRTL } = useLanguage();
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-2' : 'space-x-2'}`}>
              <FileText className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold">tenders.fyi</h1>
            </div>
            <nav className={`hidden md:flex items-center ${isRTL ? 'space-x-reverse space-x-6' : 'space-x-6'}`}>
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                {t('nav.features')}
              </a>
              <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
                {t('nav.about')}
              </a>
              <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
                {t('nav.dashboard')}
              </Link>
              <LanguageSwitcher />
              <Button variant="outline" size="sm">
                {t('common.get_started')}
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className={`text-4xl md:text-6xl font-bold mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>
            {t('home.title')}
          </h2>
          <p className={`text-xl text-muted-foreground mb-8 max-w-2xl mx-auto ${isRTL ? 'text-right' : 'text-left'}`}>
            {t('home.subtitle')}
          </p>
          <div className={`flex flex-col sm:flex-row gap-4 justify-center ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
            <Button size="lg" className="text-lg px-8">
              <Search className={`h-5 w-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              {t('home.browse_tenders')}
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8">
              {t('home.learn_more')}
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h3 className={`text-3xl font-bold mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>{t('home.why_choose')}</h3>
            <p className={`text-muted-foreground max-w-2xl mx-auto ${isRTL ? 'text-right' : 'text-left'}`}>
              {t('home.why_description')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className={isRTL ? 'text-right' : 'text-left'}>
                <TrendingUp className="h-8 w-8 text-primary mb-2" />
                <CardTitle>{t('home.real_time')}</CardTitle>
                <CardDescription>
                  {t('home.real_time_desc')}
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card>
              <CardHeader className={isRTL ? 'text-right' : 'text-left'}>
                <Search className="h-8 w-8 text-primary mb-2" />
                <CardTitle>{t('home.smart_filtering')}</CardTitle>
                <CardDescription>
                  {t('home.smart_filtering_desc')}
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card>
              <CardHeader className={isRTL ? 'text-right' : 'text-left'}>
                <Clock className="h-8 w-8 text-primary mb-2" />
                <CardTitle>{t('home.deadline_tracking')}</CardTitle>
                <CardDescription>
                  {t('home.deadline_tracking_desc')}
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card>
              <CardHeader className={isRTL ? 'text-right' : 'text-left'}>
                <Building2 className="h-8 w-8 text-primary mb-2" />
                <CardTitle>{t('home.government_focus')}</CardTitle>
                <CardDescription>
                  {t('home.government_focus_desc')}
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">{t('home.active_tenders')}</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">{t('home.government_entities')}</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">{t('home.monitoring')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl text-center">
          <h3 className={`text-3xl font-bold mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>{t('home.about_title')}</h3>
          <p className={`text-lg text-muted-foreground mb-8 ${isRTL ? 'text-right' : 'text-left'}`}>
            {t('home.about_desc')}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Badge variant="secondary">{t('home.python_scraping')}</Badge>
            <Badge variant="secondary">{t('home.real_time_updates')}</Badge>
            <Badge variant="secondary">{t('home.smart_notifications')}</Badge>
            <Badge variant="secondary">{t('home.advanced_search')}</Badge>
            <Badge variant="secondary">{t('home.deadline_tracking_badge')}</Badge>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className={`flex items-center justify-center ${isRTL ? 'space-x-reverse space-x-2' : 'space-x-2'} mb-4`}>
            <FileText className="h-6 w-6 text-primary" />
            <span className="text-lg font-semibold">tenders.fyi</span>
          </div>
          <p className={`text-muted-foreground mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>
            {t('home.footer_desc')}
          </p>
          <div className={`text-sm text-muted-foreground ${isRTL ? 'text-right' : 'text-left'}`}>
            {t('home.copyright')}
          </div>
        </div>
      </footer>
    </div>
  );
}