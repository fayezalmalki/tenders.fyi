#!/usr/bin/env python3
"""
Main entry point for the tenders.fyi scraper
"""

import argparse
import logging
import sys
import os
from datetime import datetime
from etimad_scraper import EtimadScraper
from scheduler import TenderScheduler

# Setup logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('logs/main.log'),
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)

def run_scraper_once(page_size=1000, export_excel=True):
    """Run the scraper once"""
    logger.info("Running scraper once...")
    scraper = EtimadScraper()
    tenders = scraper.run_scraper(page_size=page_size, export_excel=export_excel)
    logger.info(f"Scraping completed. Processed {len(tenders)} tenders.")
    return tenders

def run_scheduler():
    """Run the scheduler for continuous scraping"""
    logger.info("Starting scheduler...")
    scheduler = TenderScheduler()
    scheduler.start_scheduler()

def run_api():
    """Run the API server"""
    logger.info("Starting API server...")
    import uvicorn
    from api import app
    uvicorn.run(app, host="0.0.0.0", port=8000)

def main():
    parser = argparse.ArgumentParser(description="Tenders.fyi Scraper")
    parser.add_argument(
        "command",
        choices=["scrape", "schedule", "api", "all"],
        help="Command to run: scrape (once), schedule (continuous), api (server), all (scrape + api)"
    )
    parser.add_argument(
        "--page-size",
        type=int,
        default=1000,
        help="Page size for scraping (default: 1000)"
    )
    parser.add_argument(
        "--no-excel",
        action="store_true",
        help="Skip Excel export"
    )
    parser.add_argument(
        "--port",
        type=int,
        default=8000,
        help="Port for API server (default: 8000)"
    )
    
    args = parser.parse_args()
    
    # Create necessary directories
    os.makedirs("data", exist_ok=True)
    os.makedirs("logs", exist_ok=True)
    
    try:
        if args.command == "scrape":
            run_scraper_once(
                page_size=args.page_size,
                export_excel=not args.no_excel
            )
        elif args.command == "schedule":
            run_scheduler()
        elif args.command == "api":
            run_api()
        elif args.command == "all":
            # Run scraper once, then start API
            run_scraper_once(
                page_size=args.page_size,
                export_excel=not args.no_excel
            )
            run_api()
    except KeyboardInterrupt:
        logger.info("Shutting down...")
        sys.exit(0)
    except Exception as e:
        logger.error(f"Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
