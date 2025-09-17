#!/bin/bash

# Railway Migration Script for tenders.fyi
# This script will connect to Railway and run the database migration

echo "🚀 Starting Railway Migration Process..."

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "❌ Railway CLI not found. Installing..."
    npm install -g @railway/cli
fi

# Check if token is set
if [ -z "$RAILWAY_TOKEN" ]; then
    echo "❌ RAILWAY_TOKEN not set. Please run:"
    echo "export RAILWAY_TOKEN=your_token_here"
    exit 1
fi

echo "✅ Railway CLI found"
echo "✅ Token is set"

# Link to the project
echo "🔗 Linking to Railway project..."
railway link

# Check project status
echo "📊 Checking project status..."
railway status

# Run the migration
echo "🔄 Running database migration..."
railway run python python-scraper/migrate_to_postgres.py

echo "✅ Migration completed!"
echo "🌐 Your Railway API should now have real data"
echo "🔗 Test your API: https://tendersfyi-production.up.railway.app/api/tenders?limit=5"
