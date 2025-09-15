# Railway Deployment Steps

## 🚀 Step-by-Step Railway Deployment

### **Step 1: Connect GitHub Repository**

1. **Go to [Railway.app](https://railway.app)**
2. **Click "New Project"**
3. **Select "Deploy from GitHub repo"**
4. **Choose your `tenders.fyi` repository**
5. **Railway will automatically detect the Python app**

### **Step 2: Configure Services**

Railway will create two services automatically:

#### **Service 1: Web Service (Python API)**
- **Name**: `tenders-api` (or similar)
- **Root Directory**: `python-scraper`
- **Build Command**: Automatically detected
- **Start Command**: `uvicorn src.api:app --host 0.0.0.0 --port $PORT`

#### **Service 2: PostgreSQL Database**
- **Name**: `postgres` (or similar)
- **Type**: PostgreSQL
- **Automatically configured**

### **Step 3: Set Environment Variables**

In your **Web Service** settings, add these environment variables:

```
DATABASE_URL=${{postgres.DATABASE_URL}}
CORS_ORIGINS=https://tenders-tan.vercel.app,https://tenders.fyi
```

**How to add:**
1. Go to your Web Service
2. Click "Variables" tab
3. Add each variable above
4. The `${{postgres.DATABASE_URL}}` will automatically reference your PostgreSQL service

### **Step 4: Deploy**

1. **Railway will automatically deploy** when you connect the repository
2. **Wait for deployment to complete** (usually 2-5 minutes)
3. **Check the logs** to ensure everything is working

### **Step 5: Migrate Data**

Once deployed, you need to migrate your SQLite data to PostgreSQL:

#### **Option A: Run Migration Script Locally**
```bash
# Set the Railway database URL
export SUPABASE_DATABASE_URL="your-railway-postgres-url"

# Run migration
cd python-scraper
python migrate_to_postgres.py
```

#### **Option B: Run Migration in Railway**
1. Go to your Web Service in Railway
2. Click "Deployments" tab
3. Click on the latest deployment
4. Go to "Logs" tab
5. Run: `python migrate_to_postgres.py`

### **Step 6: Test Your API**

1. **Get your Railway API URL** from the service dashboard
2. **Test the endpoints:**
   ```bash
   # Test root endpoint
   curl https://your-app.railway.app/
   
   # Test tenders endpoint
   curl https://your-app.railway.app/api/tenders?limit=5
   
   # Test stats endpoint
   curl https://your-app.railway.app/api/stats
   ```

### **Step 7: Update Frontend**

1. **Go to your Vercel project settings**
2. **Add environment variable:**
   ```
   PYTHON_API_URL=https://your-app.railway.app
   ```
3. **Redeploy your frontend**

### **Step 8: Verify Everything Works**

1. **Visit your Vercel URL**: `https://tenders-tan.vercel.app`
2. **Check that tenders page loads real data**
3. **Test language switching**
4. **Verify all features work**

## 🔧 Troubleshooting

### **Common Issues:**

#### **1. Build Fails**
- Check that `requirements.txt` is in the `python-scraper` folder
- Verify Python version compatibility
- Check Railway logs for specific errors

#### **2. Database Connection Issues**
- Verify `DATABASE_URL` environment variable is set
- Check that PostgreSQL service is running
- Ensure the URL format is correct

#### **3. CORS Errors**
- Verify `CORS_ORIGINS` includes your frontend URL
- Check that the frontend is using the correct API URL

#### **4. Data Not Loading**
- Run the migration script
- Check database connection
- Verify API endpoints are working

### **Getting Help:**

1. **Check Railway Logs**: Always check the service logs first
2. **Railway Documentation**: [docs.railway.app](https://docs.railway.app)
3. **Railway Discord**: Active community support
4. **GitHub Issues**: Check your repository for any issues

## 📊 Expected Results

After successful deployment:

- ✅ **API URL**: `https://your-app.railway.app`
- ✅ **Database**: PostgreSQL with 360 tenders
- ✅ **Frontend**: Connected to Railway API
- ✅ **Cost**: $5/month total
- ✅ **Performance**: Fast, reliable, scalable

## 🎯 Next Steps

Once deployed:

1. **Set up monitoring** and alerts
2. **Configure custom domain** (optional)
3. **Set up automated backups**
4. **Plan for scaling** as usage grows
5. **Add API authentication** if needed

Your tenders.fyi application will be fully deployed and accessible worldwide! 🚀
