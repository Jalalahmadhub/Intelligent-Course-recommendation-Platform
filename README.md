# Intelligent Course Recommendation Platform 🧠

An AI-powered learning platform that creates personalized roadmaps and unlocks courses based on assessments. The platform uses AI to curate high-quality educational content (YouTube) and provides a structured learning path for any skill you want to master.

## 🚀 Features
- **AI Roadmap Generation**: Input any learning goal, and the AI agent creates a step-by-step curriculum.
- **Dynamic Content Discovery**: Automatically finds relevant YouTube courses for each roadmap phase.
- **Locked/Unlocked Learning Path**: Progress through the roadmap sequentially; next phases unlock only after passing assessments.
- **AI-Powered Assessments**: Real-time generation of multiple-choice quizzes to verify your mastery of each phase.
- **Modern Neon UI**: A sleek, futuristic interface built with Streamlit and styled with vanilla CSS.

## 🛠️ Tech Stack
- **Frontend**: [Streamlit](https://streamlit.io/)
- **Backend API**: [FastAPI](https://fastapi.tiangolo.com/)
- **Database**: [PostgreSQL](https://www.postgresql.org/) (via [SQLAlchemy](https://www.sqlalchemy.org/))
- **AI Engine**: [Groq](https://groq.com/) / [LangChain](https://www.langchain.com/)
- **Search**: YouTube Search Python

## 📁 Project Structure
```text
├── ai/                # AI Agent logic and prompts
├── backend/           # FastAPI application, models, and services
│   ├── auth/          # Authentication logic
│   ├── models/        # SQLAlchemy database models
│   ├── routers/       # API endpoints
│   └── services/      # Business logic (progress tracking, etc.)
├── streamlit_app.py   # Streamlit frontend application
├── requirements.txt   # Project dependencies
└── .env               # Environment variables (API keys, DB URL)
```

## ⚙️ Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd "course recommender"
   ```

2. **Set up a virtual environment**:
   ```bash
   python -m venv myenv
   source myenv/bin/activate  # On Windows: myenv\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure Environment Variables**:
   Create a `.env` file in the root directory with the following:
   ```env
   GROQ_API_KEY=your_groq_key
   DATABASE_URL=your_postgresql_url
   SECRET_KEY=your_jwt_secret_key
   ```

## 🏃 Running the Application

### 1. Start the Backend API
```bash
uvicorn backend.main:app --reload --port 8000
```

### 2. Start the Frontend
```bash
streamlit run streamlit_app.py
```

Open your browser and navigate to `http://localhost:8501`.

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License
[MIT License](LICENSE)
