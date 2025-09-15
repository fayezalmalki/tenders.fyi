"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

interface LanguageContextType {
  language: 'en' | 'ar';
  setLanguage: (lang: 'en' | 'ar') => void;
  isRTL: boolean;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.tenders': 'Tenders',
    'nav.dashboard': 'Dashboard',
    'nav.features': 'Features',
    'nav.about': 'About',
    
    // Home page
    'home.title': 'Saudi Government Tenders Made Simple',
    'home.subtitle': 'Track and discover government tenders from Etimad platform with real-time updates, smart filtering, and comprehensive project details.',
    'home.browse_tenders': 'Browse Tenders',
    'home.learn_more': 'Learn More',
    'home.why_choose': 'Why Choose tenders.fyi?',
    'home.why_description': 'We make government tenders accessible and actionable for businesses of all sizes.',
    'home.real_time': 'Real-time Updates',
    'home.real_time_desc': 'Get instant notifications when new tenders match your criteria',
    'home.smart_filtering': 'Smart Filtering',
    'home.smart_filtering_desc': 'Filter by sector, value, location, and deadline with advanced search',
    'home.deadline_tracking': 'Deadline Tracking',
    'home.deadline_tracking_desc': 'Never miss important deadlines with automated reminders',
    'home.government_focus': 'Government Focus',
    'home.government_focus_desc': 'Specialized in Saudi government tenders from Etimad platform',
    'home.active_tenders': 'Active Tenders',
    'home.government_entities': 'Government Entities',
    'home.monitoring': 'Monitoring',
    'home.about_title': 'About tenders.fyi',
    'home.about_desc': "We're building the most comprehensive platform for Saudi government tenders. Our Python-powered scraper continuously monitors the Etimad platform to bring you the latest opportunities in real-time.",
    'home.python_scraping': 'Python Scraping',
    'home.real_time_updates': 'Real-time Updates',
    'home.smart_notifications': 'Smart Notifications',
    'home.advanced_search': 'Advanced Search',
    'home.deadline_tracking_badge': 'Deadline Tracking',
    'home.footer_desc': 'Your gateway to Saudi government tenders',
    'home.copyright': '© 2025 tenders.fyi. Built with Next.js and Python.',
    
    // Tenders page
    'tenders.title': 'Government Tenders',
    'tenders.subtitle': 'Discover and track Saudi government tenders from Etimad platform',
    'tenders.filters': 'Filters',
    'tenders.search': 'Search',
    'tenders.search_placeholder': 'Search tenders...',
    'tenders.sector': 'Sector',
    'tenders.all_sectors': 'All sectors',
    'tenders.location': 'Location',
    'tenders.all_locations': 'All locations',
    'tenders.value_range': 'Value Range',
    'tenders.any_value': 'Any value',
    'tenders.active_tenders': 'Active Tenders',
    'tenders.tenders_found': 'tenders found',
    'tenders.last_updated': 'Last updated',
    'tenders.title_col': 'Title',
    'tenders.entity_col': 'Entity',
    'tenders.value_col': 'Value',
    'tenders.deadline_col': 'Deadline',
    'tenders.location_col': 'Location',
    'tenders.sector_col': 'Sector',
    'tenders.status_col': 'Status',
    'tenders.actions_col': 'Actions',
    'tenders.view_details': 'View Details',
    
    // Dashboard
    'dashboard.title': 'Dashboard',
    'dashboard.scraper_status': 'Scraper Status',
    'dashboard.total_scraped': 'Total Scraped',
    'dashboard.active_keywords': 'Active Keywords',
    'dashboard.errors': 'Errors',
    'dashboard.tenders_collected': 'Tenders collected',
    'dashboard.keywords_monitoring': 'Keywords monitoring',
    'dashboard.last_24_hours': 'Last 24 hours',
    'dashboard.keyword_management': 'Keyword Management',
    'dashboard.keyword_desc': 'Manage keywords for tender monitoring',
    'dashboard.add_keyword': 'Add new keyword...',
    'dashboard.add': 'Add',
    'dashboard.scraper_controls': 'Scraper Controls',
    'dashboard.scraper_desc': 'Start or stop the tender scraper',
    'dashboard.start_scraper': 'Start Scraper',
    'dashboard.stop_scraper': 'Stop Scraper',
    'dashboard.scraping_with': 'Scraping with keywords',
    'dashboard.scraped_results': 'Scraped Results',
    'dashboard.tenders_found': 'tenders found',
    'dashboard.export_csv': 'CSV',
    'dashboard.export_json': 'JSON',
    'dashboard.search_tenders': 'Search tenders...',
    'dashboard.all_sectors': 'All Sectors',
    'dashboard.view': 'View',
    
    // Common
    'common.subscribe': 'Subscribe',
    'common.get_started': 'Get Started',
    'common.settings': 'Settings',
    'common.active': 'Active',
    'common.expired': 'Expired',
    'common.running': 'Running',
    'dashboard.stopped': 'Stopped',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.tenders': 'المناقصات',
    'nav.dashboard': 'لوحة التحكم',
    'nav.features': 'المميزات',
    'nav.about': 'حول',
    
    // Home page
    'home.title': 'مناقصات الحكومة السعودية مبسطة',
    'home.subtitle': 'تتبع واكتشف مناقصات الحكومة من منصة اعتماد مع التحديثات الفورية والفلترة الذكية وتفاصيل المشاريع الشاملة.',
    'home.browse_tenders': 'تصفح المناقصات',
    'home.learn_more': 'اعرف المزيد',
    'home.why_choose': 'لماذا تختار tenders.fyi؟',
    'home.why_description': 'نجعل مناقصات الحكومة متاحة وقابلة للتنفيذ للشركات من جميع الأحجام.',
    'home.real_time': 'التحديثات الفورية',
    'home.real_time_desc': 'احصل على إشعارات فورية عند ظهور مناقصات جديدة تطابق معاييرك',
    'home.smart_filtering': 'الفلترة الذكية',
    'home.smart_filtering_desc': 'فلترة حسب القطاع والقيمة والموقع والموعد النهائي مع البحث المتقدم',
    'home.deadline_tracking': 'تتبع المواعيد النهائية',
    'home.deadline_tracking_desc': 'لا تفوت المواعيد النهائية المهمة مع التذكيرات التلقائية',
    'home.government_focus': 'التركيز الحكومي',
    'home.government_focus_desc': 'متخصص في مناقصات الحكومة السعودية من منصة اعتماد',
    'home.active_tenders': 'مناقصات نشطة',
    'home.government_entities': 'جهات حكومية',
    'home.monitoring': 'مراقبة',
    'home.about_title': 'حول tenders.fyi',
    'home.about_desc': 'نحن نبني المنصة الأكثر شمولية لمناقصات الحكومة السعودية. يقوم مستخرجنا المدفوع بـ Python بمراقبة منصة اعتماد باستمرار لجلب أحدث الفرص في الوقت الفعلي.',
    'home.python_scraping': 'استخراج Python',
    'home.real_time_updates': 'التحديثات الفورية',
    'home.smart_notifications': 'الإشعارات الذكية',
    'home.advanced_search': 'البحث المتقدم',
    'home.deadline_tracking_badge': 'تتبع المواعيد النهائية',
    'home.footer_desc': 'بوابتك لمناقصات الحكومة السعودية',
    'home.copyright': '© 2025 tenders.fyi. مبني بـ Next.js و Python.',
    
    // Tenders page
    'tenders.title': 'مناقصات الحكومة',
    'tenders.subtitle': 'اكتشف وتتبع مناقصات الحكومة السعودية من منصة اعتماد',
    'tenders.filters': 'المرشحات',
    'tenders.search': 'بحث',
    'tenders.search_placeholder': 'البحث في المناقصات...',
    'tenders.sector': 'القطاع',
    'tenders.all_sectors': 'جميع القطاعات',
    'tenders.location': 'الموقع',
    'tenders.all_locations': 'جميع المواقع',
    'tenders.value_range': 'نطاق القيمة',
    'tenders.any_value': 'أي قيمة',
    'tenders.active_tenders': 'مناقصات نشطة',
    'tenders.tenders_found': 'مناقصة موجودة',
    'tenders.last_updated': 'آخر تحديث',
    'tenders.title_col': 'العنوان',
    'tenders.entity_col': 'الجهة',
    'tenders.value_col': 'القيمة',
    'tenders.deadline_col': 'الموعد النهائي',
    'tenders.location_col': 'الموقع',
    'tenders.sector_col': 'القطاع',
    'tenders.status_col': 'الحالة',
    'tenders.actions_col': 'الإجراءات',
    'tenders.view_details': 'عرض التفاصيل',
    
    // Dashboard
    'dashboard.title': 'لوحة التحكم',
    'dashboard.scraper_status': 'حالة المستخرج',
    'dashboard.total_scraped': 'إجمالي المستخرج',
    'dashboard.active_keywords': 'الكلمات المفتاحية النشطة',
    'dashboard.errors': 'الأخطاء',
    'dashboard.tenders_collected': 'مناقصة مجمعة',
    'dashboard.keywords_monitoring': 'كلمات مفتاحية مراقبة',
    'dashboard.last_24_hours': 'آخر 24 ساعة',
    'dashboard.keyword_management': 'إدارة الكلمات المفتاحية',
    'dashboard.keyword_desc': 'إدارة الكلمات المفتاحية لمراقبة المناقصات',
    'dashboard.add_keyword': 'إضافة كلمة مفتاحية جديدة...',
    'dashboard.add': 'إضافة',
    'dashboard.scraper_controls': 'تحكم المستخرج',
    'dashboard.scraper_desc': 'بدء أو إيقاف مستخرج المناقصات',
    'dashboard.start_scraper': 'بدء المستخرج',
    'dashboard.stop_scraper': 'إيقاف المستخرج',
    'dashboard.scraping_with': 'استخراج بكلمات مفتاحية',
    'dashboard.scraped_results': 'النتائج المستخرجة',
    'dashboard.tenders_found': 'مناقصة موجودة',
    'dashboard.export_csv': 'CSV',
    'dashboard.export_json': 'JSON',
    'dashboard.search_tenders': 'البحث في المناقصات...',
    'dashboard.all_sectors': 'جميع القطاعات',
    'dashboard.view': 'عرض',
    
    // Common
    'common.subscribe': 'اشتراك',
    'common.get_started': 'ابدأ الآن',
    'common.settings': 'الإعدادات',
    'common.active': 'نشط',
    'common.expired': 'منتهي الصلاحية',
    'common.running': 'يعمل',
    'dashboard.stopped': 'متوقف',
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const isRTL = language === 'ar';

  useEffect(() => {
    // Set document direction and language
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language, isRTL]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, isRTL, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
