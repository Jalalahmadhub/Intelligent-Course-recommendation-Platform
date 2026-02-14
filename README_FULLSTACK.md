# AI Course Recommendation Platform

A full-stack intelligent course recommendation system powered by AI that creates personalized learning roadmaps.

## 🎯 Project Overview

This platform uses advanced AI (powered by Groq's LLaMA 3.3) to generate customized learning paths based on user goals. It features:

- **AI-Powered Roadmap Generation**: Automatically creates structured learning paths
- **YouTube Course Integration**: Curates relevant YouTube courses for each step
- **Smart Assessments**: Generates AI-powered quizzes to test knowledge
- **Progress Tracking**: Sequential course unlocking system
- **User Authentication**: Secure JWT-based authentication

## 🏗️ Architecture

### Backend (FastAPI + PostgreSQL)
- **Framework**: FastAPI
- **Database**: PostgreSQL (Neon)
- **AI**: LangChain + Groq (LLaMA 3.3)
- **Auth**: JWT tokens with bcrypt password hashing
- **ORM**: SQLAlchemy

### Frontend (Next.js + TypeScript)
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API

## 📁 Project Structure

```
Intelligent-Course-recommendation-Platform/
├── backend/                    # FastAPI backend
│   ├── main.py                # Main API application
│   ├── database.py            # Database configuration
│   ├── init_db.py             # Database initialization
│   ├── auth/                  # Authentication module
│   │   └── security.py        # JWT & password handling
│   ├── models/                # Pydantic models
│   │   ├── assessment.py
│   │   ├── roadmap.py
│   │   └── sql_models.py      # SQLAlchemy models
│   ├── routers/               # API routes
│   │   └── auth.py
│   └── services/              # Business logic
│       └── progress.py
├── ai/                        # AI Agent
│   └── agent.py               # Roadmap & assessment generation
├── frontend/                  # Next.js frontend
│   ├── src/
│   │   ├── app/              # Next.js pages
│   │   ├── components/       # React components
│   │   ├── contexts/         # React contexts
│   │   ├── lib/              # Utilities & API client
│   │   └── types/            # TypeScript types
│   └── package.json
├── .env                       # Environment variables
└── requirements.txt           # Python dependencies
```

## 🚀 Getting Started

### Prerequisites

- Python 3.12+
- Node.js 18+
- PostgreSQL database (or Neon account)
- Groq API key

### Backend Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd Intelligent-Course-recommendation-Platform
```

2. Create and activate virtual environment:
```bash
python -m venv myenv
# On Windows
myenv\Scripts\activate
# On Linux/Mac
source myenv/bin/activate
```

3. Install Python dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file in root directory:
```env
GROQ_API_KEY=your_groq_api_key
DATABASE_URL=your_postgresql_url
SECRET_KEY=your_secret_key_for_jwt
```

5. Initialize the database:
```bash
python backend/init_db.py
```

6. Run the backend server:
```bash
uvicorn backend.main:app --reload
```

The backend will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

4. Run the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 📚 API Documentation

Once the backend is running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### Main Endpoints

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

#### Roadmap
- `POST /roadmap` - Generate new learning roadmap
- `GET /roadmap/{id}` - Get specific roadmap
- `GET /api/user/progress` - Get user's current progress

#### Courses & Assessments
- `GET /course/{id}/assessment` - Get AI-generated assessment
- `POST /course/{id}/submit` - Submit assessment results

## 🎨 Features

### 1. User Authentication
- Secure registration and login
- JWT token-based authentication
- Password hashing with bcrypt

### 2. AI Roadmap Generation
- Natural language goal processing
- Structured learning path creation
- Automatic YouTube course curation
- Sequential course ordering

### 3. Smart Assessments
- AI-generated multiple-choice questions
- 5 questions per course
- Detailed explanations for each answer
- 70% passing threshold

### 4. Progress Tracking
- Sequential course unlocking
- Completion tracking
- Visual progress indicators
- Automatic next course unlock on passing

## 🛠️ Technologies Used

### Backend
- **FastAPI**: Modern Python web framework
- **SQLAlchemy**: SQL toolkit and ORM
- **PostgreSQL**: Relational database
- **LangChain**: LLM framework
- **Groq**: AI inference platform
- **Pydantic**: Data validation
- **python-jose**: JWT tokens
- **bcrypt**: Password hashing

### Frontend
- **Next.js 15**: React framework
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS
- **React Hooks**: Modern React patterns

## 📊 Database Schema

### Users
- id, full_name, email, hashed_password, created_at

### Roadmaps
- id, user_id, topic, target_role, difficulty

### Courses
- id, roadmap_id, title, description, youtube_url, order, is_locked, is_completed

### AssessmentAttempts
- id, course_id, score, passed, timestamp

## 🔒 Security

- JWT-based authentication
- Bcrypt password hashing
- Protected API endpoints
- CORS configuration
- Environment variable management

## 🚀 Deployment

### Backend Deployment
- Deploy to services like Railway, Render, or Heroku
- Set environment variables
- Configure PostgreSQL database

### Frontend Deployment
- Deploy to Vercel, Netlify, or similar
- Set `NEXT_PUBLIC_API_URL` to production backend URL
- Build command: `npm run build`

## 📝 Future Enhancements

- [ ] Multiple roadmaps per user
- [ ] Social features (share roadmaps)
- [ ] Progress analytics dashboard
- [ ] Course recommendations based on performance
- [ ] Integration with more learning platforms
- [ ] Mobile app version
- [ ] Collaborative learning features
- [ ] Gamification elements

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

Your Name - Initial work

## 🙏 Acknowledgments

- Groq for AI inference
- LangChain for LLM framework
- YouTube for educational content
- Neon for PostgreSQL hosting
