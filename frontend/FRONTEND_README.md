# AI Course Recommendation Platform - Frontend

This is the Next.js frontend for the AI-powered Course Recommendation Platform.

## Features

- 🎯 **AI-Powered Roadmap Generation**: Generate personalized learning paths based on your goals
- 🔐 **User Authentication**: Secure login and registration system
- 📺 **YouTube Course Integration**: Curated YouTube courses for each learning step
- 📝 **Smart Assessments**: AI-generated quizzes to test your knowledge
- 📊 **Progress Tracking**: Monitor your learning journey and unlock courses sequentially
- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **API Communication**: Fetch API
- **Authentication**: JWT Tokens

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Backend server running on `http://localhost:8000`

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── dashboard/         # User dashboard
│   │   ├── login/             # Login page
│   │   ├── register/          # Registration page
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # Reusable React components
│   │   ├── AssessmentModal.tsx
│   │   ├── CourseCard.tsx
│   │   └── Navbar.tsx
│   ├── contexts/              # React Context providers
│   │   └── AuthContext.tsx
│   ├── lib/                   # Utility functions
│   │   └── api.ts             # API client functions
│   └── types/                 # TypeScript type definitions
│       └── index.ts
├── .env.local                 # Environment variables
├── package.json
└── tsconfig.json
```

## API Endpoints Used

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /roadmap` - Create learning roadmap
- `GET /roadmap/{id}` - Get specific roadmap
- `GET /api/user/progress` - Get user progress
- `GET /course/{id}/assessment` - Get course assessment
- `POST /course/{id}/submit` - Submit assessment

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
