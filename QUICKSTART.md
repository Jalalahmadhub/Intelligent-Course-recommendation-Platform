# 🚀 Quick Start Guide

## Prerequisites
- Python 3.12+
- Node.js 18+
- PostgreSQL database (Neon)
- Groq API key

## Step 1: Backend Setup

1. **Activate Virtual Environment**
```bash
# On Windows
myenv\Scripts\activate

# On Linux/Mac
source myenv/bin/activate
```

2. **Verify Environment Variables**
Check that `.env` file contains:
```env
GROQ_API_KEY=your_groq_api_key
DATABASE_URL=your_postgresql_url
SECRET_KEY=your_secret_key_for_jwt
```

3. **Initialize Database** (if not done already)
```bash
python backend/init_db.py
```

4. **Start Backend Server**
```bash
uvicorn backend.main:app --reload
```

Backend should be running at: `http://localhost:8000`
API Docs available at: `http://localhost:8000/docs`

## Step 2: Frontend Setup

1. **Open New Terminal** (keep backend running)

2. **Navigate to Frontend**
```bash
cd frontend
```

3. **Install Dependencies** (if not done)
```bash
npm install
```

4. **Start Frontend Server**
```bash
npm run dev
```

Frontend should be running at: `http://localhost:3000`

## Step 3: Test the Application

1. **Open Browser**: Navigate to `http://localhost:3000`

2. **Register Account**:
   - Click "Register"
   - Fill in: Full Name, Email, Password
   - Submit

3. **Create Roadmap**:
   - After login, you'll see the dashboard
   - Enter a learning goal (e.g., "I want to learn Python")
   - Click "Generate Roadmap"
   - Wait for AI to create your personalized path

4. **Start Learning**:
   - View your courses in order
   - Watch YouTube videos
   - Take assessments (need 70% to pass)
   - Unlock next courses

## Troubleshooting

### Backend Issues

**Port 8000 already in use:**
```bash
# Find process using port 8000
netstat -ano | findstr :8000
# Kill the process (Windows)
taskkill /PID <PID> /F
```

**Database connection error:**
- Verify `DATABASE_URL` in `.env`
- Ensure database is accessible
- Check firewall settings

**Module not found:**
```bash
pip install -r requirements.txt
```

### Frontend Issues

**Port 3000 already in use:**
- Kill process or use different port
- The terminal will prompt to use port 3001

**API connection error:**
- Ensure backend is running on `http://localhost:8000`
- Check `.env.local` has correct `NEXT_PUBLIC_API_URL`

**Module not found:**
```bash
cd frontend
npm install
```

## Development Tips

1. **Backend Changes**: 
   - Uvicorn auto-reloads on code changes
   - Check terminal for errors

2. **Frontend Changes**:
   - Next.js hot-reloads automatically
   - Clear browser cache if issues persist

3. **Database Changes**:
   - After schema changes, may need to drop tables and reinit
   - Or use Alembic for migrations

4. **API Testing**:
   - Use Swagger UI at `http://localhost:8000/docs`
   - Test endpoints before frontend integration

## Environment Variables Reference

### Backend (`.env`)
```env
GROQ_API_KEY=gsk_...           # Your Groq API key
DATABASE_URL=postgresql://...   # PostgreSQL connection string
SECRET_KEY=...                  # JWT secret (change in production)
```

### Frontend (`frontend/.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Common Commands

### Backend
```bash
# Start server
uvicorn backend.main:app --reload

# Start on different port
uvicorn backend.main:app --reload --port 8001

# Initialize database
python backend/init_db.py
```

### Frontend
```bash
# Development
npm run dev

# Production build
npm run build
npm run start

# Linting
npm run lint
```

## Next Steps

1. ✅ Backend running on port 8000
2. ✅ Frontend running on port 3000
3. ✅ Database initialized
4. ✅ Test user registration
5. ✅ Generate first roadmap
6. ✅ Complete first assessment

## Need Help?

- Check `README_FULLSTACK.md` for detailed documentation
- Review API docs at `http://localhost:8000/docs`
- Check browser console for frontend errors
- Check terminal for backend errors
