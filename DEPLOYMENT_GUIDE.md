# Tenders.fyi Deployment Guide

## Quick Start - Railway Deployment

### Prerequisites
- GitHub repository with your code
- Railway account (free at [railway.app](https://railway.app))

### Step 1: Prepare Your Repository

1. **Ensure your repository structure looks like this:**
```
tenders.fyi/
├── python-scraper/
│   ├── src/
│   │   ├── api.py
│   │   ├── etimad_scraper.py
│   │   └── main.py
│   ├── requirements.txt
│   ├── Procfile
│   ├── railway.json
│   └── migrate_to_postgres.py
└── src/ (Next.js frontend)
```

2. **Commit all changes:**
```bash
git add .
git commit -m "Add deployment configuration"
git push origin main
```

### Step 2: Deploy to Railway

1. **Go to [Railway.app](https://railway.app) and sign up/login**

2. **Create a new project:**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your `tenders.fyi` repository

3. **Add PostgreSQL Database:**
   - In your project dashboard, click "New"
   - Select "Database" → "PostgreSQL"
   - Railway will automatically create a PostgreSQL database

4. **Deploy the API:**
   - Click "New" → "GitHub Repo"
   - Select your repository
   - Set the **Root Directory** to `python-scraper`
   - Railway will automatically detect the Python app

5. **Configure Environment Variables:**
   - Go to your API service settings
   - Add these environment variables:
   ```
   DATABASE_URL=${{Postgres.DATABASE_URL}}
   CORS_ORIGINS=https://tenders-tan.vercel.app,https://tenders.fyi
   ```

### Step 3: Migrate Data

1. **Run the migration script:**
   - Go to your API service in Railway
   - Click on "Deployments" tab
   - Click on the latest deployment
   - Go to "Logs" tab
   - Run: `python migrate_to_postgres.py`

2. **Verify migration:**
   - Check the logs for "Successfully migrated X records"
   - Your data should now be in PostgreSQL

### Step 4: Update Frontend

1. **Get your Railway API URL:**
   - In Railway dashboard, go to your API service
   - Copy the domain (e.g., `https://your-app.railway.app`)

2. **Update Vercel environment variables:**
   - Go to your Vercel project settings
   - Add environment variable:
   ```
   PYTHON_API_URL=https://your-app.railway.app
   ```

3. **Redeploy frontend:**
   - Trigger a new deployment in Vercel
   - Your frontend will now use the Railway API

## Alternative: Render Deployment

### Step 1: Create render.yaml

Create `render.yaml` in your repository root:

```yaml
services:
  - type: web
    name: tenders-api
    env: python
    buildCommand: cd python-scraper && pip install -r requirements.txt
    startCommand: cd python-scraper && uvicorn src.api:app --host 0.0.0.0 --port $PORT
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

### Step 2: Deploy to Render

1. Go to [render.com](https://render.com)
2. Connect your GitHub repository
3. Render will automatically detect the `render.yaml` file
4. Deploy both the web service and database

## Testing Your Deployment

### 1. Test API Endpoints

```bash
# Test root endpoint
curl https://your-api-url.railway.app/

# Test tenders endpoint
curl https://your-api-url.railway.app/api/tenders?limit=5

# Test stats endpoint
curl https://your-api-url.railway.app/api/stats
```

### 2. Test Frontend Integration

1. Visit your Vercel URL: `https://tenders-tan.vercel.app`
2. Check that the tenders page loads real data
3. Test the language switcher (Arabic/English)
4. Verify all features work correctly

## Monitoring & Maintenance

### Railway Monitoring

1. **View Logs:**
   - Go to your service in Railway dashboard
   - Click "Deployments" → "View Logs"

2. **Monitor Performance:**
   - Railway provides built-in metrics
   - Check CPU, memory, and network usage

3. **Set up Alerts:**
   - Configure alerts for downtime
   - Monitor error rates

### Database Maintenance

1. **Backups:**
   - Railway automatically backs up PostgreSQL
   - Manual backups available in dashboard

2. **Scaling:**
   - Upgrade plan for higher usage
   - Monitor database performance

## Troubleshooting

### Common Issues

1. **API Not Responding:**
   - Check Railway logs for errors
   - Verify environment variables are set
   - Ensure database connection is working

2. **CORS Errors:**
   - Verify `CORS_ORIGINS` includes your frontend URL
   - Check that the frontend is using the correct API URL

3. **Database Connection Issues:**
   - Verify `DATABASE_URL` is correctly set
   - Check that PostgreSQL service is running
   - Run migration script if data is missing

4. **Frontend Not Loading Data:**
   - Check browser network tab for API calls
   - Verify `PYTHON_API_URL` environment variable
   - Test API endpoints directly

### Getting Help

1. **Railway Documentation:** [docs.railway.app](https://docs.railway.app)
2. **Render Documentation:** [render.com/docs](https://render.com/docs)
3. **Check Logs:** Always check service logs first
4. **Community Support:** Railway and Render have active Discord communities

## Cost Optimization

### Railway
- **Hobby Plan:** $5/month (recommended for start)
- **Pro Plan:** $20/month (for higher usage)
- **Database included** in both plans

### Render
- **Free Tier:** Limited but functional
- **Starter Plan:** $7/month
- **Database:** $7/month additional

### Tips for Cost Optimization
1. **Start with Hobby/Free tiers**
2. **Monitor usage** and upgrade only when needed
3. **Use database connection pooling**
4. **Implement caching** to reduce API calls
5. **Optimize database queries**

## Security Best Practices

1. **Environment Variables:**
   - Never commit sensitive data to Git
   - Use Railway/Render environment variable system
   - Rotate database passwords regularly

2. **API Security:**
   - Implement rate limiting
   - Add API authentication if needed
   - Use HTTPS everywhere

3. **Database Security:**
   - Use connection strings with SSL
   - Implement proper access controls
   - Regular security updates

## Next Steps

After successful deployment:

1. **Set up monitoring** and alerts
2. **Implement automated backups**
3. **Add API authentication** if needed
4. **Set up CI/CD** for automatic deployments
5. **Plan for scaling** as usage grows
6. **Add custom domain** for professional appearance

Your tenders.fyi application should now be fully deployed and accessible worldwide! 🚀
