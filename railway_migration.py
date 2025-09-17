#!/usr/bin/env python3
"""
Railway Migration Script
This script will help run the database migration on Railway
"""

import os
import requests
import json

def main():
    print("🚀 Railway Migration Helper")
    print("=" * 40)
    
    # Get the Railway token
    token = "0b950c6e-e0da-42fd-ba8d-7a5304e68d49"
    
    if not token:
        print("❌ Railway token not found!")
        return
    
    print(f"✅ Token found: {token[:10]}...")
    
    # Try to get project information
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json"
    }
    
    # GraphQL query to get projects
    query = """
    query {
        me {
            projects {
                id
                name
                services {
                    id
                    name
                    status
                }
            }
        }
    }
    """
    
    try:
        print("🔍 Fetching project information...")
        response = requests.post(
            "https://backboard.railway.app/graphql/v1",
            headers=headers,
            json={"query": query}
        )
        
        if response.status_code == 200:
            data = response.json()
            print("✅ Successfully connected to Railway!")
            print(f"Response: {json.dumps(data, indent=2)}")
        else:
            print(f"❌ Failed to connect: {response.status_code}")
            print(f"Response: {response.text}")
            
    except Exception as e:
        print(f"❌ Error: {e}")
    
    print("\n📋 MANUAL STEPS:")
    print("Since the API connection is having issues, please:")
    print("1. Go to https://railway.app")
    print("2. Sign in to your account")
    print("3. Click on your 'tenders.fyi' project")
    print("4. Click on your Python service")
    print("5. Look for 'Console' or 'Terminal' tab")
    print("6. Run: python python-scraper/migrate_to_postgres.py")
    print("\nThis will migrate your SQLite data to PostgreSQL!")

if __name__ == "__main__":
    main()

