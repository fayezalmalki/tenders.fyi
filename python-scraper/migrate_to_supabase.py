#!/usr/bin/env python3
"""
Migration script to convert SQLite database to Supabase PostgreSQL
"""

import sqlite3
import os
import psycopg2
from psycopg2.extras import RealDictCursor
import logging

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def get_sqlite_connection():
    """Get SQLite database connection"""
    return sqlite3.connect("data/tenders.db")

def get_supabase_connection():
    """Get Supabase PostgreSQL database connection"""
    database_url = os.getenv('SUPABASE_DATABASE_URL')
    if not database_url:
        raise ValueError("SUPABASE_DATABASE_URL environment variable not set")
    
    return psycopg2.connect(database_url)

def create_supabase_tables(cursor):
    """Create tables in Supabase PostgreSQL"""
    create_table_sql = """
    CREATE TABLE IF NOT EXISTS tenders (
        id SERIAL PRIMARY KEY,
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
    );
    """
    
    cursor.execute(create_table_sql)
    logger.info("Created tenders table in Supabase")

def migrate_data():
    """Migrate data from SQLite to Supabase"""
    try:
        # Connect to SQLite
        sqlite_conn = get_sqlite_connection()
        sqlite_conn.row_factory = sqlite3.Row
        sqlite_cursor = sqlite_conn.cursor()
        
        # Connect to Supabase
        supabase_conn = get_supabase_connection()
        supabase_cursor = supabase_conn.cursor()
        
        # Create tables
        create_supabase_tables(supabase_cursor)
        
        # Get all data from SQLite
        sqlite_cursor.execute("SELECT * FROM tenders")
        rows = sqlite_cursor.fetchall()
        
        logger.info(f"Found {len(rows)} records in SQLite database")
        
        # Insert data into Supabase
        insert_sql = """
        INSERT INTO tenders (
            reference_number, tender_name, agency_name, branch_name, tender_type_name,
            submition_date, last_offer_presentation_date, offers_opening_date,
            tender_activity_name, financial_fees, invitation_cost, condetional_booklet_price,
            buying_cost, remaining_days, tender_id_string, current_date,
            last_enqueries_date, last_enqueries_date_hijri, offers_opening_date_hijri,
            last_offer_presentation_date_hijri, highlighted, found_keywords, expired
        ) VALUES (
            %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s
        ) ON CONFLICT (reference_number) DO UPDATE SET
            tender_name = EXCLUDED.tender_name,
            agency_name = EXCLUDED.agency_name,
            branch_name = EXCLUDED.branch_name,
            tender_type_name = EXCLUDED.tender_type_name,
            submition_date = EXCLUDED.submition_date,
            last_offer_presentation_date = EXCLUDED.last_offer_presentation_date,
            offers_opening_date = EXCLUDED.offers_opening_date,
            tender_activity_name = EXCLUDED.tender_activity_name,
            financial_fees = EXCLUDED.financial_fees,
            invitation_cost = EXCLUDED.invitation_cost,
            condetional_booklet_price = EXCLUDED.condetional_booklet_price,
            buying_cost = EXCLUDED.buying_cost,
            remaining_days = EXCLUDED.remaining_days,
            tender_id_string = EXCLUDED.tender_id_string,
            current_date = EXCLUDED.current_date,
            last_enqueries_date = EXCLUDED.last_enqueries_date,
            last_enqueries_date_hijri = EXCLUDED.last_enqueries_date_hijri,
            offers_opening_date_hijri = EXCLUDED.offers_opening_date_hijri,
            last_offer_presentation_date_hijri = EXCLUDED.last_offer_presentation_date_hijri,
            highlighted = EXCLUDED.highlighted,
            found_keywords = EXCLUDED.found_keywords,
            expired = EXCLUDED.expired,
            updated_at = CURRENT_TIMESTAMP
        """
        
        migrated_count = 0
        for row in rows:
            try:
                supabase_cursor.execute(insert_sql, (
                    row['reference_number'], row['tender_name'], row['agency_name'],
                    row['branch_name'], row['tender_type_name'], row['submition_date'],
                    row['last_offer_presentation_date'], row['offers_opening_date'],
                    row['tender_activity_name'], row['financial_fees'], row['invitation_cost'],
                    row['condetional_booklet_price'], row['buying_cost'], row['remaining_days'],
                    row['tender_id_string'], row['current_date'], row['last_enqueries_date'],
                    row['last_enqueries_date_hijri'], row['offers_opening_date_hijri'],
                    row['last_offer_presentation_date_hijri'], row['highlighted'],
                    row['found_keywords'], row['expired']
                ))
                migrated_count += 1
            except Exception as e:
                logger.error(f"Error migrating record {row['reference_number']}: {e}")
        
        supabase_conn.commit()
        logger.info(f"Successfully migrated {migrated_count} records to Supabase")
        
        # Close connections
        sqlite_conn.close()
        supabase_conn.close()
        
    except Exception as e:
        logger.error(f"Migration failed: {e}")
        raise

if __name__ == "__main__":
    migrate_data()
