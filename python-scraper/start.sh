#!/bin/bash

# Tenders.fyi Python Scraper Startup Script

echo "🚀 Starting Tenders.fyi Python Scraper..."

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8 or higher."
    exit 1
fi

# Check if pip is installed
if ! command -v pip3 &> /dev/null; then
    echo "❌ pip3 is not installed. Please install pip3."
    exit 1
fi

# Create necessary directories
echo "📁 Creating directories..."
mkdir -p data
mkdir -p logs

# Install dependencies
echo "📦 Installing Python dependencies..."
pip3 install -r requirements.txt

# Check if virtual environment should be used
if [ "$1" = "--venv" ]; then
    echo "🐍 Creating virtual environment..."
    python3 -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt
fi

# Run the scraper based on command
case "$1" in
    "scrape")
        echo "🔍 Running scraper once..."
        python3 src/main.py scrape
        ;;
    "schedule")
        echo "⏰ Starting scheduler..."
        python3 src/main.py schedule
        ;;
    "api")
        echo "🌐 Starting API server..."
        python3 src/main.py api
        ;;
    "all")
        echo "🔄 Running scraper and starting API..."
        python3 src/main.py all
        ;;
    *)
        echo "Usage: $0 [scrape|schedule|api|all|--venv]"
        echo ""
        echo "Commands:"
        echo "  scrape   - Run scraper once"
        echo "  schedule - Start continuous scraping scheduler"
        echo "  api      - Start API server only"
        echo "  all      - Run scraper once then start API"
        echo "  --venv   - Create and use virtual environment"
        echo ""
        echo "Examples:"
        echo "  $0 scrape     # Run scraper once"
        echo "  $0 api        # Start API server"
        echo "  $0 all        # Run scraper + API"
        echo "  $0 --venv all # Use virtual environment"
        exit 1
        ;;
esac
