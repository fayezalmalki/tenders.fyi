# Tenders.fyi Deployment Guide

This guide covers deploying both the Next.js frontend and Python scraper backend.

## 🚀 Quick Deployment

### Frontend (Next.js)
```bash
# Build and deploy to Vercel
npm run build
vercel --prod
```

### Backend (Python)
```bash
# Navigate to Python scraper
cd python-scraper

# Run scraper and API
./start.sh all
```

## 📋 Detailed Deployment

### 1. Frontend Deployment (Vercel)

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel:**
   ```bash
   vercel --prod
   ```

3. **Set environment variables in Vercel dashboard:**
   ```
   PYTHON_API_URL=https://your-python-api-domain.com
   ```

### 2. Backend Deployment (Python)

#### Option A: Local Server
```bash
cd python-scraper
./start.sh all
```

#### Option B: Cloud Server (Ubuntu/Debian)
```bash
# Install Python and dependencies
sudo apt update
sudo apt install python3 python3-pip

# Clone and setup
cd python-scraper
pip3 install -r requirements.txt

# Run with systemd service
sudo systemctl start tenders-scraper
```

#### Option C: Docker (Recommended for production)
```dockerfile
# Dockerfile
FROM python:3.9-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY src/ ./src/
COPY start.sh .

RUN chmod +x start.sh

EXPOSE 8000

CMD ["./start.sh", "all"]
```

### 3. Database Setup

The SQLite database is automatically created on first run:
```bash
cd python-scraper
python3 src/main.py scrape
```

### 4. Environment Configuration

Create `.env` file in `python-scraper/` directory:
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

# Logging
LOG_LEVEL=INFO
LOG_FILE=logs/scraper.log
```

## 🔧 Production Configuration

### 1. Reverse Proxy (Nginx)
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location /api/ {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### 2. Systemd Service
```ini
# /etc/systemd/system/tenders-scraper.service
[Unit]
Description=Tenders.fyi Scraper
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/path/to/tenders.fyi/python-scraper
ExecStart=/usr/bin/python3 src/main.py schedule
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

### 3. SSL Certificate (Let's Encrypt)
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

## 📊 Monitoring

### 1. Health Checks
```bash
# Frontend health
curl https://your-domain.com/api/health

# Backend health
curl http://localhost:8000/api/health
```

### 2. Log Monitoring
```bash
# View logs
tail -f python-scraper/logs/main.log
tail -f python-scraper/logs/scheduler.log
```

### 3. Database Monitoring
```bash
# Check database size
ls -lh python-scraper/data/tenders.db

# Query database
sqlite3 python-scraper/data/tenders.db "SELECT COUNT(*) FROM tenders;"
```

## 🔄 Automated Deployment

### GitHub Actions
```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - run: vercel --prod --token ${{ secrets.VERCEL_TOKEN }}

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-python@v2
        with:
          python-version: '3.9'
      - run: |
          cd python-scraper
          pip install -r requirements.txt
          python src/main.py scrape
```

## 🚨 Troubleshooting

### Common Issues

1. **Python API not responding:**
   ```bash
   # Check if API is running
   curl http://localhost:8000/api/health
   
   # Restart API
   cd python-scraper
   python3 src/main.py api
   ```

2. **Database errors:**
   ```bash
   # Check database permissions
   ls -la python-scraper/data/
   
   # Recreate database
   rm python-scraper/data/tenders.db
   python3 src/main.py scrape
   ```

3. **Scraping failures:**
   ```bash
   # Check logs
   tail -f python-scraper/logs/main.log
   
   # Test scraping manually
   python3 src/main.py scrape --page-size 100
   ```

4. **Frontend build errors:**
   ```bash
   # Clear cache and rebuild
   rm -rf .next
   npm run build
   ```

## 📈 Performance Optimization

### 1. Database Optimization
```sql
-- Add indexes for better performance
CREATE INDEX idx_tenders_agency ON tenders(agency_name);
CREATE INDEX idx_tenders_sector ON tenders(tender_activity_name);
CREATE INDEX idx_tenders_expired ON tenders(expired);
CREATE INDEX idx_tenders_highlighted ON tenders(highlighted);
```

### 2. API Caching
```python
# Add Redis caching in api.py
from functools import lru_cache

@lru_cache(maxsize=100)
def get_cached_tenders():
    # Cached tender data
    pass
```

### 3. Frontend Optimization
```typescript
// Add SWR for client-side caching
import useSWR from 'swr'

const { data } = useSWR('/api/tenders', fetcher)
```

## 🔒 Security Considerations

1. **Environment Variables:** Never commit `.env` files
2. **API Keys:** Use secure key management
3. **Rate Limiting:** Implement rate limiting for API
4. **CORS:** Configure CORS properly for production
5. **HTTPS:** Always use HTTPS in production
6. **Database:** Secure database access and backups

## 📞 Support

For deployment issues:
1. Check the logs in `python-scraper/logs/`
2. Verify environment variables
3. Test API endpoints manually
4. Check database connectivity
5. Review firewall and network settings

---

**Happy Deploying! 🚀**
