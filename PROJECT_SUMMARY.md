# 📋 Project Summary: AI Course Recommendation Platform

## Overview
A full-stack intelligent learning platform that uses AI to generate personalized course roadmaps, curate YouTube content, and create assessments.

## Backend Analysis

### Core Technologies
- **Framework**: FastAPI (Python 3.12)
- **Database**: PostgreSQL with SQLAlchemy ORM
- **AI Engine**: LangChain + Groq (LLaMA 3.3-70B)
- **Authentication**: JWT with bcrypt
- **API Style**: RESTful

### Backend Features

#### 1. Authentication System (`backend/routers/auth.py`)
- User registration with email validation
- Secure login with OAuth2 password flow
- JWT token generation and validation
- Password hashing with bcrypt
- Protected route middleware

#### 2. AI Agent (`ai/agent.py`)
- **Query Validation**: Filters non-educational requests
- **Roadmap Generation**: Creates 3-5 step learning paths
- **YouTube Integration**: Auto-curates course videos
- **Assessment Generation**: Creates 5-question MCQ tests
- **Parallel Processing**: Concurrent YouTube link fetching

#### 3. Data Models

**SQL Models (`backend/models/sql_models.py`)**:
- `User`: id, full_name, email, hashed_password, created_at
- `Roadmap`: id, user_id, topic, target_role, difficulty
- `Course`: id, roadmap_id, title, description, youtube_url, order, is_locked, is_completed
- `AssessmentAttempt`: id, course_id, score, passed, timestamp

**Pydantic Models**:
- `Roadmap`: AI output schema
- `Assessment`: Quiz structure
- `UserCreate`, `Token`, `GoalRequest`: API contracts

#### 4. Progress Service (`backend/services/progress.py`)
- Saves AI-generated roadmaps to database
- Sequential course unlocking logic
- Assessment submission and grading
- Auto-unlock next course on 70% pass

#### 5. API Endpoints (`backend/main.py`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/` | Welcome message | No |
| POST | `/api/auth/register` | Register user | No |
| POST | `/api/auth/login` | Login user | No |
| POST | `/roadmap` | Generate roadmap | Yes |
| GET | `/roadmap/{id}` | Get roadmap | Yes |
| GET | `/api/user/progress` | Get latest roadmap | Yes |
| GET | `/course/{id}/assessment` | Get AI quiz | Yes |
| POST | `/course/{id}/submit` | Submit assessment | Yes |

### Backend Architecture Highlights
- **CORS enabled** for frontend integration
- **Manual serialization** to avoid ORM issues
- **Error handling** with HTTPException
- **Validation** prevents non-educational queries
- **Security** with password hashing and JWT

## Frontend Architecture

### Core Technologies
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: React Context API
- **Client-Side Routing**: Next.js navigation

### Frontend Structure

#### 1. Pages (`src/app/`)

**Home Page (`page.tsx`)**:
- Hero section with CTA
- Feature highlights
- How it works section
- Responsive design

**Login Page (`login/page.tsx`)**:
- Email/password form
- Error handling
- Auto-redirect after login
- Link to registration

**Register Page (`register/page.tsx`)**:
- Full name, email, password fields
- Password confirmation
- Auto-login after registration
- Validation feedback

**Dashboard Page (`dashboard/page.tsx`)**:
- Roadmap creation interface
- Progress visualization
- Course grid display
- Sequential unlocking UI

#### 2. Components (`src/components/`)

**Navbar.tsx**:
- Conditional rendering (logged in/out)
- User greeting
- Navigation links
- Logout functionality

**CourseCard.tsx**:
- Course info display
- Lock/unlock status
- YouTube link button
- Assessment trigger
- Completion indicator

**AssessmentModal.tsx**:
- Question-by-question flow
- Answer selection UI
- Progress indicator
- Results with explanations
- Score calculation
- Pass/fail feedback

#### 3. Core Logic

**AuthContext (`src/contexts/AuthContext.tsx`)**:
- Global auth state
- Token management
- User data caching
- Login/logout functions

**API Client (`src/lib/api.ts`)**:
- Centralized API calls
- Auth header injection
- Error handling
- Type-safe responses

**TypeScript Types (`src/types/index.ts`)**:
- Complete type definitions
- Match backend schemas
- Type safety across app

### Frontend Features

#### User Experience
1. **Onboarding**: Clean registration → instant login → dashboard
2. **Roadmap Creation**: Simple text input → AI processing → visual roadmap
3. **Learning Flow**: Watch video → take quiz → unlock next
4. **Progress Tracking**: Visual indicators, completion stats
5. **Responsive Design**: Works on mobile, tablet, desktop

#### UI/UX Highlights
- **Gradients**: Modern color schemes
- **Icons**: Emoji-based visual language
- **Loading States**: Spinners and disabled states
- **Feedback**: Success/error messages
- **Modals**: Overlay for assessments
- **Cards**: Clean course presentation

## Integration Points

### Authentication Flow
1. User registers → Backend creates user
2. User logs in → Backend returns JWT
3. Frontend stores token in localStorage
4. All API calls include token in headers
5. Backend validates token on protected routes

### Roadmap Generation Flow
1. User enters goal in dashboard
2. Frontend validates input
3. POST to `/roadmap` with goal
4. Backend validates educational intent
5. AI generates roadmap structure
6. AI fetches YouTube links in parallel
7. Backend saves to database
8. Frontend displays roadmap with locked courses

### Assessment Flow
1. User clicks "Take Assessment" on unlocked course
2. Frontend opens modal, fetches questions
3. Backend generates AI quiz
4. User answers questions
5. Frontend calculates score
6. POST to `/course/{id}/submit`
7. Backend marks course complete if passed
8. Backend unlocks next course
9. Frontend refreshes roadmap

## Key Features

### 1. Sequential Learning
- First course always unlocked
- Must pass assessment (70%) to proceed
- Clear visual indicators of progress

### 2. AI Intelligence
- Validates requests are educational
- Creates structured learning paths
- Generates relevant assessments
- Curates YouTube content

### 3. User Management
- Secure authentication
- Personal roadmaps per user
- Progress persistence
- One active roadmap per user

### 4. Content Quality
- AI-selected YouTube courses
- Difficulty-appropriate assessments
- Detailed answer explanations
- Structured learning progression

## Technical Decisions

### Backend
- **FastAPI**: Fast, modern, auto-docs
- **PostgreSQL**: Relational data integrity
- **LangChain**: Structured LLM outputs
- **Groq**: Fast AI inference
- **Manual Serialization**: Better control

### Frontend
- **Next.js App Router**: Modern React patterns
- **TypeScript**: Type safety
- **Tailwind**: Rapid styling
- **Context API**: Simple state management
- **No external state library**: Keeps it lightweight

## Security Considerations
- Passwords hashed with bcrypt
- JWT tokens for stateless auth
- Protected API endpoints
- CORS configuration
- Input validation on backend
- XSS prevention in frontend

## Performance Optimizations
- Parallel YouTube link fetching
- Frontend caching in Context
- Minimal re-renders
- Lazy loading of modals
- Database indexing on foreign keys

## Future Enhancements Possible
1. Multiple roadmaps per user
2. Roadmap sharing/templates
3. Advanced analytics
4. Certificate generation
5. Discussion forums
6. Peer learning features
7. Mobile app
8. Offline mode
9. Premium features
10. Integration with Coursera, Udemy, etc.

## Deployment Considerations

### Backend
- Use environment variables for secrets
- Set up production PostgreSQL
- Configure CORS for production domain
- Use production-grade WSGI server (Gunicorn)
- Add rate limiting
- Implement logging
- Set up monitoring

### Frontend
- Set production API URL
- Build optimization
- CDN for static assets
- SEO optimization
- Analytics integration
- Error tracking (Sentry)

## File Count Summary
- **Backend Files**: ~15 Python files
- **Frontend Files**: ~10 TypeScript/TSX files
- **Configuration**: 5+ config files
- **Total Lines**: ~3000+ lines of code

## Dependencies

### Backend (key packages)
- fastapi
- sqlalchemy
- langchain-groq
- langchain-community
- python-jose[cryptography]
- bcrypt
- pydantic

### Frontend (key packages)
- next (15.x)
- react (19.x)
- typescript
- tailwindcss
- eslint

## Conclusion

This is a **production-ready MVP** with:
✅ Complete authentication system
✅ AI-powered content generation
✅ User progress tracking
✅ Modern, responsive UI
✅ Type-safe codebase
✅ Secure implementation
✅ Scalable architecture

The platform successfully combines AI capabilities with practical education delivery, providing real value to users seeking structured learning paths.
