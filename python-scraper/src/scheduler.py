import schedule
import time
import logging
from datetime import datetime
from etimad_scraper import EtimadScraper

# Setup logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('logs/scheduler.log'),
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)

class TenderScheduler:
    def __init__(self):
        self.scraper = EtimadScraper()
        
    def run_scraper_job(self):
        """Job to run the scraper"""
        try:
            logger.info("Starting scheduled scraper job...")
            start_time = datetime.now()
            
            # Run scraper
            tenders = self.scraper.run_scraper(page_size=1000, export_excel=False)
            
            end_time = datetime.now()
            duration = (end_time - start_time).total_seconds()
            
            logger.info(f"Scraper job completed successfully. "
                       f"Processed {len(tenders)} tenders in {duration:.2f} seconds")
            
        except Exception as e:
            logger.error(f"Scraper job failed: {e}")
    
    def start_scheduler(self):
        """Start the scheduler with predefined jobs"""
        logger.info("Starting tender scheduler...")
        
        # Schedule jobs
        # Run every 6 hours
        schedule.every(6).hours.do(self.run_scraper_job)
        
        # Run at 9 AM daily
        schedule.every().day.at("09:00").do(self.run_scraper_job)
        
        # Run at 3 PM daily
        schedule.every().day.at("15:00").do(self.run_scraper_job)
        
        # Run at 9 PM daily
        schedule.every().day.at("21:00").do(self.run_scraper_job)
        
        logger.info("Scheduler started with the following jobs:")
        logger.info("- Every 6 hours")
        logger.info("- Daily at 9:00 AM")
        logger.info("- Daily at 3:00 PM") 
        logger.info("- Daily at 9:00 PM")
        
        # Run initial scrape
        logger.info("Running initial scrape...")
        self.run_scraper_job()
        
        # Keep scheduler running
        while True:
            schedule.run_pending()
            time.sleep(60)  # Check every minute

if __name__ == "__main__":
    scheduler = TenderScheduler()
    scheduler.start_scheduler()
