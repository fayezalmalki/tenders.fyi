# Tenders.fyi Hosting Plan

## Current Architecture

### Frontend (Next.js)
- **Status**: ✅ Deployed on Vercel
- **URL**: https://tenders-tan.vercel.app
- **Features**: Arabic/RTL support, real-time data integration

### Backend (Python FastAPI)
- **Status**: 🔄 Running locally
- **Current Setup**: SQLite database with 360 real tenders
- **Features**: RESTful API, CORS enabled, comprehensive filtering

## Hosting Options Analysis

### 🚀 Recommended: Railway (Primary Choice)

**Why Railway?**
- ✅ **FastAPI Native Support**: Excellent FastAPI deployment experience
- ✅ **Database Integration**: Built-in PostgreSQL with easy migration from SQLite
- ✅ **Simple Deployment**: Git-based deployment with automatic builds
- ✅ **Cost Effective**: $5/month for hobby plan with database included
- ✅ **Environment Variables**: Easy configuration management
- ✅ **Custom Domains**: Free custom domain support
- ✅ **Logs & Monitoring**: Built-in logging and monitoring

**Pricing:**
- Hobby Plan: $5/month (includes database)
- Pro Plan: $20/month (for higher usage)

**Deployment Steps:**
1. Connect GitHub repository
2. Add environment variables
3. Configure database migration
4. Deploy with one click

### 🥈 Alternative: Render

**Why Render?**
- ✅ **Free Tier Available**: Good for testing and small projects
- ✅ **FastAPI Support**: Native FastAPI deployment
- ✅ **Managed PostgreSQL**: Easy database setup
- ✅ **Auto-deploy**: Git-based deployment
- ✅ **Custom Domains**: Free custom domain

**Pricing:**
- Free Tier: Limited but functional
- Starter Plan: $7/month

### 🥉 Alternative: Fly.io

**Why Fly.io?**
- ✅ **Global Edge Deployment**: Fast worldwide performance
- ✅ **Docker Support**: Container-based deployment
- ✅ **PostgreSQL**: Managed database service
- ✅ **Scaling**: Easy horizontal scaling

**Pricing:**
- Shared CPU: $1.94/month
- PostgreSQL: $2.95/month

## Database Migration Strategy

### Current: SQLite
- **File**: `data/tenders.db`
- **Records**: 360 tenders
- **Size**: ~2MB

### Target: PostgreSQL
- **Benefits**: Better performance, concurrent access, cloud hosting
- **Migration**: Automated script to convert SQLite to PostgreSQL

### Migration Script
```python
# migrate_to_postgres.py
import sqlite3
import psycopg2
from sqlalchemy import create_engine

def migrate_sqlite_to_postgres():
    # Connect to SQLite
    sqlite_conn = sqlite3.connect('data/tenders.db')
    sqlite_conn.row_factory = sqlite3.Row
    
    # Connect to PostgreSQL
    postgres_conn = psycopg2.connect(
        host=os.getenv('DATABASE_URL'),
        database=os.getenv('DB_NAME'),
        user=os.getenv('DB_USER'),
        password=os.getenv('DB_PASSWORD')
    )
    
    # Migrate data
    # ... migration logic
```

## Environment Configuration

### Required Environment Variables
```bash
# Database
DATABASE_URL=postgresql://user:password@host:port/database
DB_NAME=tenders_db
DB_USER=tenders_user
DB_PASSWORD=secure_password

# API Configuration
API_HOST=0.0.0.0
API_PORT=8000
CORS_ORIGINS=https://tenders-tan.vercel.app,https://tenders.fyi

# Scraping Configuration
SCRAPER_ENABLED=true
SCRAPER_INTERVAL=3600  # 1 hour
MAX_WORKERS=10
```

## Deployment Steps

### 1. Railway Deployment (Recommended)

#### Step 1: Prepare Repository
```bash
# Add deployment files
echo "web: uvicorn src.api:app --host 0.0.0.0 --port \$PORT" > Procfile
echo "python-scraper/" > .railwayignore
```

#### Step 2: Database Migration
```python
# Add to requirements.txt
psycopg2-binary>=2.9.0
```

#### Step 3: Update API Configuration
```python
# Update src/api.py
import os
import psycopg2
from sqlalchemy import create_engine

def get_db_connection():
    if os.getenv('DATABASE_URL'):
        return psycopg2.connect(os.getenv('DATABASE_URL'))
    else:
        return sqlite3.connect("data/tenders.db")
```

#### Step 4: Deploy to Railway
1. Connect GitHub repository to Railway
2. Add PostgreSQL service
3. Set environment variables
4. Deploy

### 2. Render Deployment (Alternative)

#### Step 1: Create render.yaml
```yaml
services:
  - type: web
    name: tenders-api
    env: python
    buildCommand: pip install -r requirements.txt
    startCommand: uvicorn src.api:app --host 0.0.0.0 --port $PORT
    envVars:
      - key: DATABASE_URL
        fromDatabase:
          name: tenders-db
          property: connectionString

databases:
  - name: tenders-db
    databaseName: tenders
    user: tenders_user
```

### 3. Fly.io Deployment (Alternative)

#### Step 1: Create Dockerfile
```dockerfile
FROM python:3.12-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .
EXPOSE 8000

CMD ["uvicorn", "src.api:app", "--host", "0.0.0.0", "--port", "8000"]
```

#### Step 2: Create fly.toml
```toml
app = "tenders-api"
primary_region = "iad"

[build]

[env]
  PORT = "8000"

[[services]]
  http_checks = []
  internal_port = 8000
  processes = ["app"]
  protocol = "tcp"
  script_checks = []

  [services.concurrency]
    hard_limit = 25
    soft_limit = 20
    type = "connections"

  [[services.ports]]
    force_https = true
    handlers = ["http"]
    port = 80

  [[services.ports]]
    handlers = ["tls", "http"]
    port = 443

  [[services.tcp_checks]]
    grace_period = "1s"
    interval = "15s"
    restart_limit = 0
    timeout = "2s"
```

## Cost Analysis

### Railway (Recommended)
- **API Hosting**: $5/month
- **Database**: Included
- **Total**: $5/month

### Render
- **API Hosting**: $7/month
- **Database**: $7/month
- **Total**: $14/month

### Fly.io
- **API Hosting**: $1.94/month
- **Database**: $2.95/month
- **Total**: $4.89/month

## Next Steps

### Immediate Actions
1. ✅ **Test Local Integration**: Complete
2. 🔄 **Choose Hosting Platform**: Railway (recommended)
3. ⏳ **Set up Railway Account**: Create account and connect repository
4. ⏳ **Configure Database**: Set up PostgreSQL service
5. ⏳ **Deploy API**: Deploy Python API to Railway
6. ⏳ **Update Frontend**: Update Vercel environment variables
7. ⏳ **Test Production**: Verify full stack integration

### Long-term Considerations
- **Monitoring**: Set up application monitoring
- **Backup Strategy**: Implement database backups
- **Scaling**: Plan for increased traffic
- **Security**: Implement API authentication if needed
- **CDN**: Consider CDN for static assets

## Security Considerations

### API Security
- ✅ **CORS Configuration**: Properly configured
- ⏳ **Rate Limiting**: Implement rate limiting
- ⏳ **API Authentication**: Consider API keys for production
- ⏳ **HTTPS**: Ensure all communications are encrypted

### Database Security
- ⏳ **Connection Encryption**: Use SSL connections
- ⏳ **Access Control**: Implement proper user permissions
- ⏳ **Backup Encryption**: Encrypt database backups

## Monitoring & Maintenance

### Application Monitoring
- **Health Checks**: Implement health check endpoints
- **Logging**: Structured logging for debugging
- **Metrics**: Track API usage and performance
- **Alerts**: Set up alerts for downtime

### Database Maintenance
- **Regular Backups**: Automated daily backups
- **Performance Monitoring**: Track query performance
- **Index Optimization**: Optimize database indexes
- **Data Cleanup**: Regular cleanup of old data

## Conclusion

**Recommended Path**: Railway deployment with PostgreSQL database
- **Cost**: $5/month
- **Complexity**: Low
- **Reliability**: High
- **Scalability**: Good

This setup provides a robust, cost-effective solution for hosting the tenders.fyi API with room for future growth.
