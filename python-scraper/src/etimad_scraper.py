import requests
import pandas as pd
import openpyxl
from openpyxl.styles import PatternFill
from datetime import datetime
import concurrent.futures
import logging
import sqlite3
import json
from typing import List, Dict, Any

# Setup logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

class EtimadScraper:
    def __init__(self, db_path: str = "data/tenders.db"):
        self.db_path = db_path
        self.keywords = [
            # Tech
            "مشاريع تقنية", "تطوير برمجيات", "منصة رقمية", "ذكاء اصطناعي", "تطبيق جوال", "خدمات سحابية",
            "tech tenders", "software development", "digital platform", "artificial intelligence", "mobile app", "cloud services",

            # Business
            "خدمات الأعمال", "تطوير أعمال", "شراكات", "خدمات الشركات", "دعم المشاريع الصغيرة",
            "business services", "business development", "partnerships", "corporate services", "SME support",

            # Construction
            "مناقصات بناء", "مقاولات", "مشاريع بنية تحتية", "أعمال مدنية", "تطوير أراضي",
            "construction tenders", "contracting", "infrastructure projects", "civil works", "land development",

            # Food & Restaurants
            "تموين غذائي", "توريد أغذية", "مطاعم", "كافيهات", "خدمات التغذية",
            "food supply", "catering tenders", "restaurant tenders", "cafes", "nutrition services",

            # Coffee & Beverages
            "قهوة مختصة", "مناقصات كوفي شوب", "توريد بن", "مشروبات ساخنة", "معدات قهوة",
            "specialty coffee", "coffee shop tenders", "coffee beans supply", "hot beverages", "coffee equipment",

            # Consultation
            "استشارات أعمال", "دراسات جدوى", "استشارات مالية", "استشارات إدارية", "استشارات تقنية",
            "business consulting", "feasibility studies", "financial consulting", "management consulting", "IT consulting",

            # Licensing & Compliance
            "تراخيص تجارية", "شهادات", "امتثال تشريعي", "مستندات رسمية", "تنظيم السوق",
            "business licensing", "certification", "regulatory compliance", "official documents", "market regulation",

            # Healthcare
            "معدات طبية", "مستشفيات", "توريد أدوية", "خدمات صحية", "مناقصات طبية",
            "medical equipment", "hospitals", "pharmaceuticals", "health services", "healthcare tenders",

            # Education
            "مناهج تعليمية", "منصات تعليم", "تدريب", "محتوى تعليمي", "مدارس",
            "educational content", "learning platforms", "training", "academic services", "schools",

            # Events & Marketing
            "تنظيم فعاليات", "حملات إعلانية", "تصميم جرافيكي", "تسويق رقمي", "مؤتمرات",
            "event management", "ad campaigns", "graphic design", "digital marketing", "conferences",

            # Facilities & Operations
            "نظافة", "صيانة", "إدارة مرافق", "تشغيل المباني", "خدمات الأمن",
            "cleaning", "maintenance", "facility management", "building operations", "security services",

            # General Government Tenders
            "مناقصات السعودية", "منصة اعتماد", "مشتريات حكومية", "عقود رسمية", "مشاريع الدولة",
            "Saudi tenders", "Etimad platform", "government procurement", "public contracts", "national projects"
        ]
        self.init_database()

    def get_base_url(self, page_size: int) -> str:
        """Generate the base URL for scraping Etimad platform"""
        return f"https://tenders.etimad.sa/Tender/AllSupplierTendersForVisitorAsync?&MultipleSearch={{keyword}}&" \
               f"TenderCategory=0&ReferenceNumber=&TenderNumber=&agency=&ConditionaBookletRange=&PublishDate=&" \
               f"LastOfferPresentationDate=&LastOfferPresentationDate=&TenderAreasIdString=&TenderTypeId=NaN&TenderSubActivityId=&" \
               f"AgencyCode=&FromLastOfferPresentationDateString=&ToLastOfferPresentationDateString=&SortDirection=DESC&Sort=SubmitionDate&" \
               f"PageSize={page_size}&IsSearch=true&ConditionaBookletRange=&PublishDate=undefined&PageNumber=1&_=1716253758545"

    def init_database(self):
        """Initialize SQLite database for storing tenders"""
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS tenders (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                reference_number TEXT UNIQUE,
                tender_name TEXT,
                agency_name TEXT,
                branch_name TEXT,
                tender_type_name TEXT,
                submition_date TEXT,
                last_offer_presentation_date TEXT,
                offers_opening_date TEXT,
                tender_activity_name TEXT,
                financial_fees REAL,
                invitation_cost REAL,
                condetional_booklet_price REAL,
                buying_cost REAL,
                remaining_days INTEGER,
                tender_id_string TEXT,
                current_date TEXT,
                last_enqueries_date TEXT,
                last_enqueries_date_hijri TEXT,
                offers_opening_date_hijri TEXT,
                last_offer_presentation_date_hijri TEXT,
                highlighted BOOLEAN,
                found_keywords TEXT,
                expired BOOLEAN,
                scraped_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        
        conn.commit()
        conn.close()

    def fetch_data(self, keyword: str, page_size: int) -> List[Dict[str, Any]]:
        """Fetch data for a single keyword"""
        url = self.get_base_url(page_size).format(keyword=keyword)
        try:
            response = requests.get(url, timeout=30)
            response.raise_for_status()
            logging.info(f"Fetched data for keyword: {keyword}")
            
            data = response.json()
            return data.get('data', [])
        except requests.exceptions.RequestException as e:
            logging.error(f"Request failed for keyword {keyword}: {e}")
            return []
        except requests.exceptions.JSONDecodeError:
            logging.error(f"Response content is not in JSON format for keyword {keyword}")
            return []

    def scrape_data(self, page_size: int = 1000) -> List[Dict[str, Any]]:
        """Scrape data using concurrent requests"""
        logging.info(f"Starting to scrape data with page size: {page_size}")
        
        # Use ThreadPoolExecutor to fetch data in parallel
        with concurrent.futures.ThreadPoolExecutor(max_workers=10) as executor:
            results = list(executor.map(lambda keyword: self.fetch_data(keyword, page_size), self.keywords))

        # Flatten the list of results
        combined_results = [item for sublist in results for item in sublist]

        # Remove duplicates based on 'referenceNumber'
        unique_results = {item['referenceNumber']: item for item in combined_results}.values()

        logging.info(f"Scraped {len(unique_results)} unique tenders")
        return list(unique_results)

    def process_tender_data(self, item: Dict[str, Any]) -> Dict[str, Any]:
        """Process and structure tender data"""
        tender_name = item.get('tenderName', '')
        found_keywords = [keyword for keyword in self.keywords if keyword in tender_name]
        highlighted = bool(found_keywords)

        # Determine if the project is expired
        last_offer_date = item.get('lastOfferPresentationDate', '')
        is_expired = False
        if last_offer_date:
            try:
                offer_date = datetime.strptime(last_offer_date.split('T')[0], '%Y-%m-%d')
                is_expired = offer_date < datetime.now()
            except (ValueError, IndexError):
                pass

        return {
            'reference_number': item.get('referenceNumber'),
            'tender_name': tender_name,
            'agency_name': item.get('agencyName'),
            'branch_name': item.get('branchName'),
            'tender_type_name': item.get('tenderTypeName'),
            'submition_date': item.get('submitionDate'),
            'last_offer_presentation_date': last_offer_date,
            'offers_opening_date': item.get('offersOpeningDate'),
            'tender_activity_name': item.get('tenderActivityName'),
            'financial_fees': item.get('financialFees', 0),
            'invitation_cost': item.get('invitationCost', 0),
            'condetional_booklet_price': item.get('condetionalBookletPrice', 0),
            'buying_cost': item.get('buyingCost', 0),
            'remaining_days': item.get('remainingDays'),
            'tender_id_string': item.get('tenderIdString'),
            'current_date': item.get('currentDate'),
            'last_enqueries_date': item.get('lastEnqueriesDate'),
            'last_enqueries_date_hijri': item.get('lastEnqueriesDateHijri'),
            'offers_opening_date_hijri': item.get('offersOpeningDateHijri'),
            'last_offer_presentation_date_hijri': item.get('lastOfferPresentationDateHijri'),
            'highlighted': highlighted,
            'found_keywords': ', '.join(found_keywords),
            'expired': is_expired
        }

    def save_to_database(self, tenders: List[Dict[str, Any]]):
        """Save tenders to SQLite database"""
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        for tender in tenders:
            cursor.execute('''
                INSERT OR REPLACE INTO tenders (
                    reference_number, tender_name, agency_name, branch_name, tender_type_name,
                    submition_date, last_offer_presentation_date, offers_opening_date,
                    tender_activity_name, financial_fees, invitation_cost, condetional_booklet_price,
                    buying_cost, remaining_days, tender_id_string, current_date,
                    last_enqueries_date, last_enqueries_date_hijri, offers_opening_date_hijri,
                    last_offer_presentation_date_hijri, highlighted, found_keywords, expired
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (
                tender['reference_number'], tender['tender_name'], tender['agency_name'],
                tender['branch_name'], tender['tender_type_name'], tender['submition_date'],
                tender['last_offer_presentation_date'], tender['offers_opening_date'],
                tender['tender_activity_name'], tender['financial_fees'], tender['invitation_cost'],
                tender['condetional_booklet_price'], tender['buying_cost'], tender['remaining_days'],
                tender['tender_id_string'], tender['current_date'], tender['last_enqueries_date'],
                tender['last_enqueries_date_hijri'], tender['offers_opening_date_hijri'],
                tender['last_offer_presentation_date_hijri'], tender['highlighted'],
                tender['found_keywords'], tender['expired']
            ))
        
        conn.commit()
        conn.close()
        logging.info(f"Saved {len(tenders)} tenders to database")

    def export_to_excel(self, tenders: List[Dict[str, Any]], filename: str = None):
        """Export tenders to Excel with highlighting"""
        if filename is None:
            today = datetime.today().strftime('%Y-%m-%d')
            filename = f'data/tenders_{today}.xlsx'

        # Convert to DataFrame with Arabic column names
        df_data = []
        for tender in tenders:
            df_data.append({
                'الرقم المرجعي': tender['reference_number'],
                'تاريخ النشر': tender['submition_date'],
                'نوع المشروع': tender['tender_type_name'],
                'اسم المشروع': tender['tender_name'],
                'اسم الفرع': tender['branch_name'],
                'اسم الوكالة': tender['agency_name'],
                'نوع المنافسة': tender['tender_type_name'],
                'تاريخ اليوم': tender['current_date'],
                'اخر موعد لإستلام الاستفسارات': tender['last_enqueries_date'],
                'آخر موعد لتقديم العروض': tender['last_offer_presentation_date'],
                'تاريخ ووقت فتح العروض': tender['offers_opening_date'],
                'تاريخ الاستفسار الأخير "هجري"': tender['last_enqueries_date_hijri'],
                'عروض تاريخ الافتتاح "هجري"': tender['offers_opening_date_hijri'],
                'تاريخ تقديم العرض الأخير "هجري"': tender['last_offer_presentation_date_hijri'],
                'النشاط الأساسي': tender['tender_activity_name'],
                'الرسوم المالية': tender['financial_fees'],
                'تكلفة الدعوة': tender['invitation_cost'],
                'سعر الكتيب المشروط': tender['condetional_booklet_price'],
                'تكلفة الشراء': tender['buying_cost'],
                'قيمة وثائق المنافسة': tender['buying_cost'] + tender['condetional_booklet_price'],
                'الأيام المتبقية': tender['remaining_days'],
                'الرابط': f'https://tenders.etimad.sa/Tender/DetailsForVisitor?STenderId={tender["tender_id_string"]}',
                'highlighted': tender['highlighted'],
                'found_keywords': tender['found_keywords'],
                'Expired': tender['expired']
            })

        df = pd.DataFrame(df_data)
        df.to_excel(filename, index=False)

        # Apply highlighting
        wb = openpyxl.load_workbook(filename)
        ws = wb.active

        # Define fill colors
        highlight_fill = PatternFill(start_color="ADD8E6", end_color="ADD8E6", fill_type="solid")
        expired_fill = PatternFill(start_color="FFA07A", end_color="FFA07A", fill_type="solid")

        # Apply colors
        for row in ws.iter_rows(min_row=2, max_row=ws.max_row, min_col=1, max_col=ws.max_column):
            if row[-3].value:  # 'highlighted' column
                for cell in row:
                    cell.fill = highlight_fill
            if row[-1].value:  # 'Expired' column
                for cell in row:
                    cell.fill = expired_fill

        wb.save(filename)
        logging.info(f"Exported {len(tenders)} tenders to {filename}")

    def get_tenders_from_db(self, limit: int = 100, offset: int = 0) -> List[Dict[str, Any]]:
        """Retrieve tenders from database"""
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        
        cursor.execute('''
            SELECT * FROM tenders 
            ORDER BY scraped_at DESC 
            LIMIT ? OFFSET ?
        ''', (limit, offset))
        
        rows = cursor.fetchall()
        conn.close()
        
        return [dict(row) for row in rows]

    def run_scraper(self, page_size: int = 1000, export_excel: bool = True):
        """Main method to run the scraper"""
        logging.info("Starting Etimad scraper...")
        
        # Scrape data
        raw_data = self.scrape_data(page_size)
        
        # Process data
        processed_tenders = [self.process_tender_data(item) for item in raw_data]
        
        # Save to database
        self.save_to_database(processed_tenders)
        
        # Export to Excel if requested
        if export_excel:
            self.export_to_excel(processed_tenders)
        
        logging.info(f"Scraping completed. Processed {len(processed_tenders)} tenders.")
        return processed_tenders

if __name__ == "__main__":
    scraper = EtimadScraper()
    scraper.run_scraper(page_size=1000)
