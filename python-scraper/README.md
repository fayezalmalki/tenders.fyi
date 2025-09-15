# Tenders.fyi Python Scraper

A comprehensive Python scraper for monitoring Saudi government tenders from the Etimad platform.

## 🎯 Overview

This scraper continuously monitors the Etimad platform for new government tenders, processes the data, stores it in a SQLite database, and provides a REST API for the Next.js frontend.

## 🏗️ Structure

```
python-scraper/
├── src/
│   ├── etimad_scraper.py    # Main scraper class
│   ├── api.py               # FastAPI server
│   ├── scheduler.py         # Automated scheduling
│   └── main.py              # Entry point
├── data/                    # Database and Excel exports
├── logs/                    # Log files
├── requirements.txt         # Python dependencies
├── start.sh                 # Startup script
├── env.example              # Environment variables template
└── README.md               # This file
```

## ✨ Features

- **Real-time Monitoring**: Continuous scraping of Etimad platform
- **Smart Filtering**: Keyword-based filtering for relevant tenders
- **Data Processing**: Clean and structure tender data
- **Database Integration**: SQLite database with full CRUD operations
- **REST API**: FastAPI server with comprehensive endpoints
- **Automated Scheduling**: Configurable scraping intervals
- **Excel Export**: Formatted Excel files with highlighting
- **Concurrent Processing**: Multi-threaded scraping for performance
- **Error Handling**: Robust error handling and logging
- **Health Monitoring**: API health checks and monitoring

## 🚀 Quick Start

### Prerequisites
- Python 3.8 or higher
- pip3

### Installation

1. **Clone and navigate to the scraper directory:**
   ```bash
   cd python-scraper
   ```

2. **Run the startup script:**
   ```bash
   ./start.sh scrape    # Run scraper once
   ./start.sh api       # Start API server
   ./start.sh all       # Run scraper + API
   ```

3. **Or install manually:**
   ```bash
   pip3 install -r requirements.txt
   python3 src/main.py scrape
   ```

## 📋 Usage

### Command Line Interface

```bash
# Run scraper once
python3 src/main.py scrape

# Start continuous scheduler
python3 src/main.py schedule

# Start API server
python3 src/main.py api

# Run scraper then start API
python3 src/main.py all

# With custom page size
python3 src/main.py scrape --page-size 2000

# Skip Excel export
python3 src/main.py scrape --no-excel
```

### Startup Script

```bash
# Make executable (first time only)
chmod +x start.sh

# Run scraper once
./start.sh scrape

# Start API server
./start.sh api

# Run everything
./start.sh all

# Use virtual environment
./start.sh --venv all
```

## 🌐 API Endpoints

The FastAPI server provides the following endpoints:

### Tenders
- `GET /api/tenders` - Get tenders with filtering
- `GET /api/tenders/{id}` - Get specific tender
- `GET /api/stats` - Get statistics
- `GET /api/health` - Health check

### Query Parameters for `/api/tenders`
- `limit` - Number of results (default: 100)
- `offset` - Pagination offset (default: 0)
- `search` - Search in title and agency
- `sector` - Filter by sector
- `location` - Filter by location
- `status` - Filter by status (active/expired)
- `highlighted_only` - Show only highlighted tenders

### Example API Calls
```bash
# Get all tenders
curl http://localhost:8000/api/tenders

# Search for technology tenders
curl "http://localhost:8000/api/tenders?search=technology&limit=50"

# Get statistics
curl http://localhost:8000/api/stats

# Health check
curl http://localhost:8000/api/health
```

## 🔧 Configuration

### Environment Variables
Copy `env.example` to `.env` and customize:

```bash
# Database
DATABASE_PATH=data/tenders.db

# API Configuration
API_HOST=0.0.0.0
API_PORT=8000

# Scraping Configuration
PAGE_SIZE=1000
MAX_WORKERS=10
REQUEST_TIMEOUT=30

# Scheduling
SCRAPE_INTERVAL_HOURS=6
DAILY_SCRAPE_TIMES=09:00,15:00,21:00
```

### Keywords Configuration
The scraper uses predefined keywords to filter relevant tenders. Keywords are defined in `etimad_scraper.py` and include:

- **Technology**: Software development, AI, mobile apps, cloud services
- **Business**: Business services, partnerships, corporate services
- **Construction**: Building, infrastructure, civil works
- **Food & Restaurants**: Catering, food supply, restaurants
- **Healthcare**: Medical equipment, hospitals, pharmaceuticals
- **Education**: Educational content, learning platforms, training
- **And more...**

## 📊 Data Structure

### Database Schema
The SQLite database stores tenders with the following structure:

```sql
CREATE TABLE tenders (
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
    highlighted BOOLEAN,
    found_keywords TEXT,
    expired BOOLEAN,
    scraped_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Excel Export
The scraper exports data to Excel with:
- Arabic column headers
- Highlighted rows for relevant tenders
- Color coding for expired projects
- Direct links to Etimad platform

## 🔄 Integration with Next.js

The Python scraper integrates with the Next.js frontend through:

1. **REST API**: Next.js fetches data from Python API
2. **Fallback System**: Mock data when Python API is unavailable
3. **Caching**: 5-minute cache for performance
4. **Error Handling**: Graceful fallback to mock data

### Next.js API Integration
```typescript
// Next.js automatically tries Python API first
const pythonData = await fetchFromPythonAPI(searchParams);

if (pythonData) {
  // Use real data from Python scraper
  return transformedTenders;
} else {
  // Fallback to mock data
  return mockTenders;
}
```

## 📈 Monitoring and Logging

### Log Files
- `logs/main.log` - Main application logs
- `logs/scheduler.log` - Scheduler-specific logs
- `logs/scraper.log` - Scraping operation logs

### Health Monitoring
```bash
# Check API health
curl http://localhost:8000/api/health

# Check database status
curl http://localhost:8000/api/stats
```

## 🚨 Error Handling

The scraper includes comprehensive error handling:

- **Network Errors**: Retry logic for failed requests
- **Data Validation**: Validation of scraped data
- **Database Errors**: Graceful handling of DB issues
- **API Errors**: Proper HTTP status codes
- **Logging**: Detailed error logging for debugging

## 🔒 Security Considerations

- **Rate Limiting**: Respectful scraping with delays
- **User Agent**: Proper user agent headers
- **Error Handling**: No sensitive data in error messages
- **CORS**: Configured for frontend integration
- **Input Validation**: All inputs are validated

## 🎯 Etimad Platform

The scraper targets the Saudi government's Etimad platform:

- **URL**: https://tenders.etimad.sa
- **Focus**: Government tenders and procurement
- **Data**: Tender details, deadlines, values, entities
- **API**: Uses the platform's AJAX endpoints
- **Compliance**: Respects platform terms of service

## 🛠️ Development

### Adding New Keywords
Edit the `keywords` list in `etimad_scraper.py`:

```python
self.keywords = [
    "new keyword 1",
    "new keyword 2",
    # ... existing keywords
]
```

### Customizing Scraping Schedule
Edit `scheduler.py`:

```python
# Add new schedule
schedule.every().monday.at("10:00").do(self.run_scraper_job)
```

### Extending API
Add new endpoints in `api.py`:

```python
@app.get("/api/custom")
async def custom_endpoint():
    return {"message": "Custom endpoint"}
```

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support and questions:
- Open an issue on GitHub
- Check the logs in the `logs/` directory
- Review the API health endpoint

---

**Built with ❤️ for the Saudi business community**
