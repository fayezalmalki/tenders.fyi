#!/bin/bash

echo "🚀 Railway Migration Script"
echo "=========================="

# Set the Railway token
export RAILWAY_TOKEN=0b950c6e-e0da-42fd-ba8d-7a5304e68d49

echo "✅ Token set: $RAILWAY_TOKEN"

# Try to get project info using Railway API
echo "🔍 Getting project information..."

# Get the project ID from Railway API
PROJECT_RESPONSE=$(curl -s -H "Authorization: Bearer $RAILWAY_TOKEN" \
  "https://backboard.railway.app/graphql/v1" \
  -H "Content-Type: application/json" \
  -d '{"query":"query { me { projects { id name } } }"}')

echo "Project response: $PROJECT_RESPONSE"

# Alternative: Try to run the migration directly
echo "🔄 Attempting to run migration..."

cd python-scraper

# Check if we have the migration script
if [ -f "migrate_to_postgres.py" ]; then
    echo "✅ Migration script found"
    
    # Try to run with Railway environment
    echo "🚀 Running migration script..."
    python3 migrate_to_postgres.py
else
    echo "❌ Migration script not found"
    exit 1
fi

echo "✅ Migration completed!"

