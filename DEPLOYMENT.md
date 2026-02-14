# 🌐 Deployment Guide

## Overview
This guide covers deploying the AI Course Recommendation Platform to production environments.

## Architecture
- **Frontend**: Next.js app (recommended: Vercel)
- **Backend**: FastAPI server (recommended: Railway/Render)
- **Database**: PostgreSQL (recommended: Neon/Supabase)
- **AI**: Groq API (serverless)

---

## Backend Deployment

### Option 1: Railway (Recommended)

1. **Create Railway Account**: https://railway.app

2. **Create New Project**:
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your repository

3. **Configure Environment Variables**:
   ```env
   GROQ_API_KEY=your_groq_api_key
   DATABASE_URL=your_postgresql_url
   SECRET_KEY=your_production_secret_key
   PORT=8000
   ```

4. **Create Procfile** (if needed):
   ```
   web: uvicorn backend.main:app --host 0.0.0.0 --port $PORT
   ```

5. **Deploy**:
   - Railway auto-deploys on push to main
   - Note the deployment URL (e.g., `https://your-app.railway.app`)

### Option 2: Render

1. **Create Render Account**: https://render.com

2. **Create New Web Service**:
   - Connect GitHub repo
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn backend.main:app --host 0.0.0.0 --port $PORT`

3. **Set Environment Variables**:
   - Same as Railway configuration

4. **Deploy**:
   - Auto-deploys from GitHub

### Option 3: Heroku

1. **Install Heroku CLI**

2. **Login and Create App**:
   ```bash
   heroku login
   heroku create your-app-name
   ```

3. **Add PostgreSQL**:
   ```bash
   heroku addons:create heroku-postgresql:mini
   ```

4. **Set Config Vars**:
   ```bash
   heroku config:set GROQ_API_KEY=your_key
   heroku config:set SECRET_KEY=your_secret
   ```

5. **Deploy**:
   ```bash
   git push heroku main
   ```

---

## Database Setup

### Option 1: Neon (Current Setup)
- Already configured in your `.env`
- Production-ready PostgreSQL
- Free tier available
- No additional setup needed

### Option 2: Supabase
1. Create project at https://supabase.com
2. Get connection string from project settings
3. Update `DATABASE_URL` in environment variables

### Option 3: Railway PostgreSQL
1. In Railway project, click "New"
2. Select "Database" → "PostgreSQL"
3. Copy connection string
4. Use in `DATABASE_URL`

---

## Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Create Vercel Account**: https://vercel.com

2. **Import Project**:
   - Click "New Project"
   - Import from GitHub
   - Select `frontend` directory

3. **Configure**:
   - Framework Preset: Next.js
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `.next`

4. **Environment Variables**:
   ```env
   NEXT_PUBLIC_API_URL=https://your-backend.railway.app
   ```

5. **Deploy**:
   - Click "Deploy"
   - Auto-deploys on git push

### Option 2: Netlify

1. **Create Netlify Account**: https://netlify.com

2. **New Site from Git**:
   - Connect repository
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `.next`

3. **Environment Variables**:
   - Add `NEXT_PUBLIC_API_URL`

4. **Deploy**:
   - Netlify builds and deploys automatically

### Option 3: Cloudflare Pages

1. **Create Cloudflare Account**

2. **Create Pages Project**:
   - Connect GitHub
   - Build command: `npm run build`
   - Build output: `.next`

3. **Set Environment Variables**

4. **Deploy**

---

## Production Checklist

### Backend
- [ ] Update `SECRET_KEY` to strong random value
- [ ] Configure CORS to allow only your frontend domain
- [ ] Set up database migrations (Alembic)
- [ ] Add rate limiting
- [ ] Configure logging
- [ ] Set up error tracking (Sentry)
- [ ] Enable HTTPS
- [ ] Add health check endpoint
- [ ] Configure database connection pooling
- [ ] Set up backup strategy

### Frontend
- [ ] Update API URL to production backend
- [ ] Enable production mode
- [ ] Add analytics (Google Analytics, Plausible)
- [ ] Configure SEO metadata
- [ ] Add error boundary
- [ ] Set up error tracking
- [ ] Enable compression
- [ ] Configure caching headers
- [ ] Add loading states
- [ ] Test on multiple devices

### Security
- [ ] Use environment variables for secrets
- [ ] Enable HTTPS on all services
- [ ] Configure CSP headers
- [ ] Add rate limiting on API
- [ ] Validate all inputs
- [ ] Sanitize user data
- [ ] Use secure cookies
- [ ] Implement CSRF protection
- [ ] Regular security audits
- [ ] Keep dependencies updated

### Performance
- [ ] Enable CDN for static assets
- [ ] Implement caching strategy
- [ ] Optimize images
- [ ] Minimize bundle size
- [ ] Enable gzip/brotli compression
- [ ] Add database indexes
- [ ] Monitor API response times
- [ ] Set up performance monitoring

---

## Environment Variables Reference

### Backend Production
```env
# AI Service
GROQ_API_KEY=your_production_groq_key

# Database
DATABASE_URL=postgresql://user:pass@host:5432/dbname

# Security
SECRET_KEY=generate_strong_random_secret_at_least_32_chars

# Optional
PORT=8000
ENVIRONMENT=production
LOG_LEVEL=info
```

### Frontend Production
```env
# API
NEXT_PUBLIC_API_URL=https://api.yourdomain.com

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Optional
NEXT_PUBLIC_ENVIRONMENT=production
```

---

## CORS Configuration

Update `backend/main.py` for production:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://yourdomain.com",
        "https://www.yourdomain.com"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## Custom Domain Setup

### Frontend (Vercel)
1. Go to Project Settings → Domains
2. Add your domain
3. Configure DNS records as shown
4. Wait for SSL certificate provisioning

### Backend (Railway)
1. Go to Settings → Domains
2. Add custom domain
3. Configure CNAME record
4. Enable SSL

---

## Monitoring & Maintenance

### Recommended Tools
- **Error Tracking**: Sentry
- **Analytics**: Google Analytics, Plausible
- **Uptime**: UptimeRobot, Pingdom
- **Performance**: New Relic, DataDog
- **Logs**: Papertrail, LogDNA

### Health Checks

Add to `backend/main.py`:
```python
@app.get("/health")
def health_check():
    return {"status": "healthy", "timestamp": datetime.now()}
```

---

## Database Migrations

### Using Alembic

1. **Install**:
   ```bash
   pip install alembic
   ```

2. **Initialize**:
   ```bash
   alembic init alembic
   ```

3. **Configure** `alembic.ini`:
   ```ini
   sqlalchemy.url = your_database_url
   ```

4. **Generate Migration**:
   ```bash
   alembic revision --autogenerate -m "Initial migration"
   ```

5. **Apply**:
   ```bash
   alembic upgrade head
   ```

---

## Backup Strategy

### Database
1. **Automated Backups**: Enable on Neon/Supabase
2. **Manual Backup**:
   ```bash
   pg_dump $DATABASE_URL > backup_$(date +%Y%m%d).sql
   ```

### Files
- Store in S3/Cloudinary if user uploads added

---

## Scaling Considerations

### Backend
- **Horizontal Scaling**: Add more Railway/Render instances
- **Caching**: Add Redis for session/API caching
- **CDN**: CloudFlare for API endpoint caching
- **Load Balancer**: Use Railway's built-in or add Nginx

### Frontend
- **Vercel**: Auto-scales globally
- **ISR**: Implement Incremental Static Regeneration
- **Edge Functions**: Move some logic to edge

### Database
- **Connection Pooling**: Use PgBouncer
- **Read Replicas**: For read-heavy workloads
- **Partitioning**: For large datasets

---

## Cost Optimization

### Free Tier Options
- **Frontend**: Vercel (free for personal projects)
- **Backend**: Railway ($5/month starter)
- **Database**: Neon (free tier available)
- **AI**: Groq (generous free tier)

### Estimated Monthly Cost
- **Hobby Project**: $0-10/month
- **Small Scale**: $20-50/month
- **Medium Scale**: $100-300/month

---

## Rollback Strategy

### Railway/Render
- Use deployment history to rollback
- One-click rollback in dashboard

### Vercel
- Instant rollback to previous deployment
- Deployment history available

### Database
- Keep migration history
- Use `alembic downgrade` for schema rollback
- Maintain recent backups

---

## Post-Deployment Testing

1. **Health Check**: Verify `/health` endpoint
2. **Authentication**: Test login/register
3. **Roadmap Generation**: Create test roadmap
4. **Assessment**: Complete a quiz
5. **Error Handling**: Test error scenarios
6. **Performance**: Check load times
7. **Mobile**: Test on mobile devices
8. **Cross-Browser**: Test on different browsers

---

## Support & Troubleshooting

### Common Issues

**CORS Errors**:
- Check `allow_origins` in backend
- Verify frontend URL is correct

**Database Connection**:
- Check `DATABASE_URL` format
- Verify network access
- Check SSL settings

**API Not Found**:
- Verify `NEXT_PUBLIC_API_URL`
- Check backend deployment status
- Review API endpoint paths

**Build Failures**:
- Check build logs
- Verify all dependencies installed
- Check environment variables

---

## Continuous Deployment

### GitHub Actions Example

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## Conclusion

Your application is now production-ready! 🚀

Key Points:
- Use environment variables for all secrets
- Enable HTTPS everywhere
- Monitor performance and errors
- Keep dependencies updated
- Regular backups
- Scale as needed

For questions or issues, refer to:
- Railway Docs: https://docs.railway.app
- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- FastAPI Docs: https://fastapi.tiangolo.com
