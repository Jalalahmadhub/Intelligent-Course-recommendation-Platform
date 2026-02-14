# 📐 UML DIAGRAMS FOR THESIS
## Intelligent Course Recommendation Platform

This document contains all UML diagrams in both PlantUML and Mermaid formats for your thesis.

---

## 1. CLASS DIAGRAM

### PlantUML Code:
```plantuml
@startuml
!theme plain

' ===== FRONTEND CLASSES =====
package "Frontend (Next.js + TypeScript)" {
    class AuthContext {
        -user: User | null
        -isLoading: boolean
        +login(email: string, password: string): Promise<void>
        +logout(): void
        +useAuth(): AuthContextType
    }
    
    class API_Client {
        +authAPI.register(data: RegisterRequest): Promise<User>
        +authAPI.login(email, password): Promise<Token>
        +authAPI.getCurrentUser(): Promise<User>
        +roadmapAPI.create(data: RoadmapRequest): Promise<Roadmap>
        +roadmapAPI.getUserProgress(): Promise<Roadmap>
        +courseAPI.getAssessment(courseId): Promise<Assessment>
        +courseAPI.submitAssessment(courseId, score): Promise<any>
    }
    
    class DashboardPage {
        -goal: string
        -source: string
        -roadmap: Roadmap | null
        -loading: boolean
        +handleCreateRoadmap(): Promise<void>
        +loadUserProgress(): Promise<void>
    }
    
    class CourseCard {
        -course: Course
        -showAssessment: boolean
        +onComplete(): void
    }
    
    class AssessmentModal {
        -courseId: number
        -assessment: Assessment | null
        -currentQuestion: number
        -answers: number[]
        -score: number
        +handleAnswer(optionIndex): void
        +calculateResults(): Promise<void>
    }
    
    class Navbar {
        +handleLogout(): void
    }
}

' ===== BACKEND CLASSES =====
package "Backend (FastAPI + Python)" {
    class FastAPI_App {
        +app: FastAPI
        +router: APIRouter
        +create_roadmap(request, db, current_user): Roadmap
        +get_roadmap(roadmap_id, db, current_user): Roadmap
        +get_user_progress(current_user, db): Roadmap
        +get_assessment(course_id, db, current_user): Assessment
        +submit_assessment(course_id, submission, db, current_user): dict
    }
    
    class AuthRouter {
        +register(user: UserCreate, db: Session): UserResponse
        +login(form_data: OAuth2PasswordRequestForm, db: Session): Token
        +read_users_me(current_user: User): UserResponse
        +get_current_user(token: str, db: Session): User
    }
    
    class Security {
        +get_password_hash(password: str): str
        +verify_password(plain_password: str, hashed_password: str): bool
        +create_access_token(data: dict, expires_delta: timedelta): str
    }
    
    class ProgressService {
        -db: Session
        +save_roadmap(topic: str, roadmap_data: dict, user_id: int): Roadmap
        +submit_assessment(course_id: int, score: float): AssessmentAttempt
    }
}

' ===== AI AGENT =====
package "AI Layer (LangChain + Groq)" {
    class RoadmapAgent {
        -llm: ChatGroq
        -yt_tool: YouTubeSearchTool
        -roadmap_parser: JsonOutputParser
        -assessment_parser: JsonOutputParser
        +validate_query(user_input: str): dict
        +generate_roadmap(user_goal: str, source: str): dict
        +generate_assessment(course_title: str, course_description: str): dict
    }
    
    class ChatGroq {
        -temperature: float
        -model_name: str
        -groq_api_key: str
        +invoke(prompt: dict): Response
    }
    
    class YouTubeSearchTool {
        +run(query: str): str
    }
}

' ===== DATABASE MODELS =====
package "Database (SQLAlchemy ORM)" {
    class User {
        +id: int <<PK>>
        +full_name: str
        +email: str <<unique>>
        +hashed_password: str
        +created_at: str
        +roadmaps: List[Roadmap]
    }
    
    class Roadmap {
        +id: int <<PK>>
        +user_id: int <<FK>>
        +topic: str
        +target_role: str
        +difficulty: str
        +user: User
        +courses: List[Course]
    }
    
    class Course {
        +id: int <<PK>>
        +roadmap_id: int <<FK>>
        +title: str
        +description: str
        +youtube_url: str
        +order: int
        +is_locked: bool
        +is_completed: bool
        +roadmap: Roadmap
        +assessments: List[AssessmentAttempt]
    }
    
    class AssessmentAttempt {
        +id: int <<PK>>
        +course_id: int <<FK>>
        +score: float
        +passed: bool
        +timestamp: str
        +course: Course
    }
}

' ===== PYDANTIC MODELS =====
package "Pydantic Models (Data Validation)" {
    class UserCreate {
        +full_name: str
        +email: EmailStr
        +password: str
    }
    
    class GoalRequest {
        +goal: str
        +source: str = "youtube"
    }
    
    class RoadmapModel {
        +topic: str
        +target_role: str
        +difficulty: str
        +steps: List[CourseStep]
    }
    
    class CourseStep {
        +title: str
        +description: str
        +youtube_url: Optional[str]
        +order: int
        +is_locked: bool
    }
    
    class AssessmentModel {
        +questions: List[Question]
    }
    
    class Question {
        +question: str
        +options: List[str]
        +correct_answer: int
        +explanation: str
    }
}

' ===== RELATIONSHIPS =====
AuthContext ..> API_Client : uses
DashboardPage ..> API_Client : uses
DashboardPage ..> CourseCard : renders
CourseCard ..> AssessmentModal : opens
Navbar ..> AuthContext : uses

FastAPI_App ..> AuthRouter : includes
FastAPI_App ..> ProgressService : uses
FastAPI_App ..> RoadmapAgent : uses
AuthRouter ..> Security : uses
ProgressService ..> User : creates/updates
ProgressService ..> Roadmap : creates/updates
ProgressService ..> Course : creates/updates
ProgressService ..> AssessmentAttempt : creates

RoadmapAgent ..> ChatGroq : uses
RoadmapAgent ..> YouTubeSearchTool : uses
RoadmapAgent ..> RoadmapModel : generates
RoadmapAgent ..> AssessmentModel : generates

User "1" --> "*" Roadmap : owns
Roadmap "1" --> "*" Course : contains
Course "1" --> "*" AssessmentAttempt : has

@enduml
```

### Mermaid Code:
```mermaid
classDiagram
    %% Frontend Classes
    class AuthContext {
        -User user
        -bool isLoading
        +login(email, password) Promise~void~
        +logout() void
    }
    
    class APIClient {
        +register(data) Promise~User~
        +login(email, password) Promise~Token~
        +createRoadmap(data) Promise~Roadmap~
        +getAssessment(courseId) Promise~Assessment~
    }
    
    class DashboardPage {
        -string goal
        -string source
        -Roadmap roadmap
        +handleCreateRoadmap() Promise~void~
    }
    
    class CourseCard {
        -Course course
        -bool showAssessment
        +onComplete() void
    }
    
    class AssessmentModal {
        -int courseId
        -Assessment assessment
        -int currentQuestion
        -List~int~ answers
        +handleAnswer(index) void
        +calculateResults() Promise~void~
    }
    
    %% Backend Classes
    class FastAPIApp {
        +create_roadmap(request, user) Roadmap
        +get_assessment(courseId, user) Assessment
        +submit_assessment(courseId, score) dict
    }
    
    class AuthRouter {
        +register(user) UserResponse
        +login(credentials) Token
        +get_current_user(token) User
    }
    
    class Security {
        +get_password_hash(password) string
        +verify_password(plain, hashed) bool
        +create_access_token(data) string
    }
    
    class ProgressService {
        -Session db
        +save_roadmap(topic, data, userId) Roadmap
        +submit_assessment(courseId, score) AssessmentAttempt
    }
    
    %% AI Classes
    class RoadmapAgent {
        -ChatGroq llm
        -YouTubeSearchTool ytTool
        +validate_query(input) dict
        +generate_roadmap(goal, source) dict
        +generate_assessment(title, description) dict
    }
    
    class ChatGroq {
        -float temperature
        -string modelName
        +invoke(prompt) Response
    }
    
    %% Database Models
    class User {
        +int id PK
        +string fullName
        +string email
        +string hashedPassword
        +List~Roadmap~ roadmaps
    }
    
    class Roadmap {
        +int id PK
        +int userId FK
        +string topic
        +List~Course~ courses
    }
    
    class Course {
        +int id PK
        +int roadmapId FK
        +string title
        +string description
        +string youtubeUrl
        +int order
        +bool isLocked
        +bool isCompleted
    }
    
    class AssessmentAttempt {
        +int id PK
        +int courseId FK
        +float score
        +bool passed
        +string timestamp
    }
    
    %% Relationships
    AuthContext ..> APIClient : uses
    DashboardPage ..> APIClient : uses
    DashboardPage ..> CourseCard : renders
    CourseCard ..> AssessmentModal : opens
    
    FastAPIApp ..> AuthRouter : includes
    FastAPIApp ..> ProgressService : uses
    FastAPIApp ..> RoadmapAgent : uses
    AuthRouter ..> Security : uses
    
    ProgressService ..> User : manages
    ProgressService ..> Roadmap : manages
    ProgressService ..> Course : manages
    
    RoadmapAgent ..> ChatGroq : uses
    
    User "1" --> "*" Roadmap : owns
    Roadmap "1" --> "*" Course : contains
    Course "1" --> "*" AssessmentAttempt : has
```

---

## 2. SEQUENCE DIAGRAM - Roadmap Generation

### PlantUML Code:
```plantuml
@startuml
!theme plain
title Roadmap Generation Flow

actor User
participant "Frontend\nDashboard" as FE
participant "API Client" as API
participant "FastAPI\nBackend" as BE
participant "RoadmapAgent" as Agent
participant "ChatGroq\n(LLaMA 3.3)" as LLM
participant "YouTube\nSearch Tool" as YT
participant "Database\n(PostgreSQL)" as DB

User -> FE: Enter learning goal\n+ Select platform (YouTube/Udemy/etc)
activate FE

FE -> FE: Validate input
FE -> API: POST /roadmap\n{goal, source}
activate API

API -> BE: HTTP POST with JWT token
activate BE

BE -> BE: Verify JWT token
BE -> BE: Extract user from token

BE -> Agent: validate_query(goal)
activate Agent

Agent -> LLM: "Is this educational?"
activate LLM
LLM --> Agent: "YES" / "NO"
deactivate LLM

alt If NOT educational
    Agent --> BE: {is_valid: false, message: "Please ask educational question"}
    BE --> API: HTTP 400 Bad Request
    API --> FE: Error: Invalid query
    FE --> User: Show error message
else If educational
    Agent --> BE: {is_valid: true}
    
    BE -> Agent: generate_roadmap(goal, source)
    
    Agent -> LLM: Generate roadmap structure\n(topic, difficulty, 3-5 courses)
    LLM --> Agent: JSON response\n{topic, difficulty, steps: [...]}
    
    Agent -> Agent: Normalize response\n(convert 'courses' to 'steps')
    Agent -> Agent: Validate fields\n(title, description, order)
    
    loop For each course (parallel)
        alt If source == "youtube"
            Agent -> YT: Search "{course title} full course"
            activate YT
            YT --> Agent: YouTube video URL
            deactivate YT
        else If source == "udemy"
            Agent -> Agent: Generate Udemy search URL
        else If source == "coursera"
            Agent -> Agent: Generate Coursera search URL
        else If source == "edx"
            Agent -> Agent: Generate edX search URL
        else If source == "freecodecamp"
            Agent -> Agent: Generate freeCodeCamp YouTube URL
        end
    end
    
    Agent --> BE: Roadmap data with links
    deactivate Agent
    
    BE -> DB: BEGIN TRANSACTION
    activate DB
    
    BE -> DB: INSERT INTO roadmaps\n(user_id, topic, difficulty)
    DB --> BE: roadmap_id
    
    loop For each course
        BE -> DB: INSERT INTO courses\n(roadmap_id, title, description, url, order, is_locked)
        DB --> BE: course_id
    end
    
    BE -> DB: COMMIT
    DB --> BE: Success
    deactivate DB
    
    BE -> BE: Serialize roadmap to JSON
    BE --> API: HTTP 200 OK\n{id, topic, courses: [...]}
    deactivate BE
    
    API --> FE: Roadmap data
    deactivate API
    
    FE -> FE: Update state\nsetRoadmap(data)
    FE --> User: Display roadmap with courses
end

deactivate FE

@enduml
```

### Mermaid Code:
```mermaid
sequenceDiagram
    actor User
    participant FE as Frontend Dashboard
    participant API as API Client
    participant BE as FastAPI Backend
    participant Agent as RoadmapAgent
    participant LLM as ChatGroq (LLaMA 3.3)
    participant YT as YouTube Tool
    participant DB as PostgreSQL

    User->>FE: Enter goal + Select platform
    activate FE
    
    FE->>API: POST /roadmap {goal, source}
    activate API
    
    API->>BE: HTTP POST with JWT
    activate BE
    
    BE->>BE: Verify token
    BE->>Agent: validate_query(goal)
    activate Agent
    
    Agent->>LLM: Is this educational?
    LLM-->>Agent: YES/NO
    
    alt Not Educational
        Agent-->>BE: {is_valid: false}
        BE-->>API: 400 Bad Request
        API-->>FE: Error
        FE-->>User: Show error
    else Educational
        Agent-->>BE: {is_valid: true}
        BE->>Agent: generate_roadmap(goal, source)
        
        Agent->>LLM: Generate roadmap structure
        LLM-->>Agent: JSON {topic, steps[]}
        
        Agent->>Agent: Normalize & validate
        
        par Parallel Link Fetching
            Agent->>YT: Search course 1
            YT-->>Agent: URL
        and
            Agent->>Agent: Generate URL (Udemy/Coursera/etc)
        end
        
        Agent-->>BE: Roadmap with links
        deactivate Agent
        
        BE->>DB: BEGIN TRANSACTION
        BE->>DB: INSERT roadmap
        DB-->>BE: roadmap_id
        
        loop Each course
            BE->>DB: INSERT course
        end
        
        BE->>DB: COMMIT
        DB-->>BE: Success
        
        BE-->>API: 200 OK {roadmap}
        deactivate BE
        
        API-->>FE: Roadmap data
        deactivate API
        
        FE->>FE: Update state
        FE-->>User: Display roadmap
    end
    
    deactivate FE
```

---

## 3. SEQUENCE DIAGRAM - Assessment Flow

### PlantUML Code:
```plantuml
@startuml
!theme plain
title Assessment Submission Flow

actor User
participant "Frontend\nCourseCard" as Card
participant "Assessment\nModal" as Modal
participant "API Client" as API
participant "FastAPI\nBackend" as BE
participant "RoadmapAgent" as Agent
participant "ChatGroq\n(LLaMA 3.3)" as LLM
participant "Progress\nService" as PS
participant "Database" as DB

User -> Card: Click "Take Assessment"
activate Card

Card -> Modal: Open modal\nwith courseId
activate Modal

Modal -> API: GET /course/{id}/assessment
activate API

API -> BE: HTTP GET with JWT
activate BE

BE -> BE: Verify JWT
BE -> DB: SELECT course WHERE id = ?
activate DB
DB --> BE: Course data
deactivate DB

BE -> BE: Check if course.is_locked == false
alt If locked
    BE --> API: HTTP 403 Forbidden
    API --> Modal: Error
    Modal --> User: Show error
else If unlocked
    BE -> Agent: generate_assessment(course.title, course.description)
    activate Agent
    
    Agent -> LLM: Generate 5 MCQ questions
    activate LLM
    LLM --> Agent: JSON {questions: [{question, options, correct_answer, explanation}, ...]}
    deactivate LLM
    
    Agent --> BE: Assessment data
    deactivate Agent
    
    BE --> API: HTTP 200 OK\n{questions: [...]}
    deactivate BE
    
    API --> Modal: Assessment data
    deactivate API
    
    Modal -> Modal: Display questions
    Modal --> User: Show question 1
    
    loop For each question
        User -> Modal: Select answer
        Modal -> Modal: Store answer
        Modal --> User: Show next question
    end
    
    User -> Modal: Submit answers
    Modal -> Modal: Calculate score\n(correct/total * 100)
    
    Modal -> API: POST /course/{id}/submit\n{score}
    activate API
    
    API -> BE: HTTP POST with JWT
    activate BE
    
    BE -> PS: submit_assessment(courseId, score)
    activate PS
    
    PS -> DB: BEGIN TRANSACTION
    activate DB
    
    PS -> DB: INSERT INTO assessment_attempts\n(course_id, score, passed, timestamp)
    DB --> PS: attempt_id
    
    alt If score >= 70%
        PS -> DB: UPDATE courses\nSET is_completed = true\nWHERE id = ?
        
        PS -> DB: SELECT next course\nWHERE roadmap_id = ?\nAND order = current_order + 1
        DB --> PS: Next course
        
        PS -> DB: UPDATE courses\nSET is_locked = false\nWHERE id = next_course_id
    end
    
    PS -> DB: COMMIT
    DB --> PS: Success
    deactivate DB
    
    PS --> BE: Assessment attempt
    deactivate PS
    
    BE --> API: HTTP 200 OK\n{score, passed, message}
    deactivate BE
    
    API --> Modal: Result
    deactivate API
    
    Modal -> Modal: Display results\nwith explanations
    Modal --> User: Show score + Next course unlocked
    
    User -> Modal: Close
    Modal -> Card: Trigger onComplete()
    deactivate Modal
    
    Card -> API: Refresh roadmap
    Card --> User: Updated roadmap
end

deactivate Card

@enduml
```

### Mermaid Code:
```mermaid
sequenceDiagram
    actor User
    participant Card as CourseCard
    participant Modal as AssessmentModal
    participant API as API Client
    participant BE as FastAPI
    participant Agent as RoadmapAgent
    participant LLM as ChatGroq
    participant PS as ProgressService
    participant DB as PostgreSQL

    User->>Card: Click "Take Assessment"
    Card->>Modal: Open (courseId)
    activate Modal
    
    Modal->>API: GET /course/{id}/assessment
    API->>BE: HTTP GET + JWT
    activate BE
    
    BE->>DB: SELECT course
    DB-->>BE: Course data
    
    alt Course is locked
        BE-->>Modal: 403 Forbidden
        Modal-->>User: Error message
    else Course unlocked
        BE->>Agent: generate_assessment(title, description)
        Agent->>LLM: Generate 5 questions
        LLM-->>Agent: {questions[]}
        Agent-->>BE: Assessment
        
        BE-->>Modal: 200 OK {questions}
        Modal->>Modal: Display question 1
        
        loop Each question
            User->>Modal: Select answer
            Modal->>Modal: Store answer
        end
        
        User->>Modal: Submit
        Modal->>Modal: Calculate score
        
        Modal->>API: POST /course/{id}/submit {score}
        API->>BE: HTTP POST + JWT
        
        BE->>PS: submit_assessment(courseId, score)
        PS->>DB: INSERT assessment_attempt
        
        alt Score >= 70%
            PS->>DB: UPDATE course (completed)
            PS->>DB: SELECT next course
            PS->>DB: UPDATE next course (unlock)
        end
        
        PS->>DB: COMMIT
        DB-->>PS: Success
        PS-->>BE: Attempt data
        
        BE-->>Modal: 200 OK {score, passed}
        Modal->>Modal: Show results + explanations
        Modal-->>User: Display score
        
        User->>Modal: Close
        Modal->>Card: onComplete()
        Card->>API: Refresh roadmap
    end
    
    deactivate Modal
```

---

## 4. USE CASE DIAGRAM

### PlantUML Code:
```plantuml
@startuml
!theme plain
left to right direction

actor "Learner\n(User)" as User
actor "LLaMA 3.3\n(AI Model)" as AI
actor "YouTube\nAPI" as YT
actor "PostgreSQL\nDatabase" as DB

rectangle "Intelligent Course Recommendation Platform" {
    usecase "Register Account" as UC1
    usecase "Login" as UC2
    usecase "Create Learning Roadmap" as UC3
    usecase "Select Course Platform" as UC3a
    usecase "View Roadmap Progress" as UC4
    usecase "Access Unlocked Course" as UC5
    usecase "Take Assessment" as UC6
    usecase "Submit Assessment" as UC7
    usecase "Unlock Next Course" as UC8
    usecase "View Assessment Results" as UC9
    usecase "Complete Roadmap" as UC10
    usecase "Logout" as UC11
    
    ' Backend Use Cases
    usecase "Validate Query" as BC1
    usecase "Generate Roadmap" as BC2
    usecase "Fetch Course Links" as BC3
    usecase "Generate Assessment" as BC4
    usecase "Calculate Score" as BC5
    usecase "Update Progress" as BC6
    usecase "Store User Data" as BC7
}

' User interactions
User --> UC1
User --> UC2
User --> UC3
User --> UC4
User --> UC5
User --> UC6
User --> UC7
User --> UC9
User --> UC10
User --> UC11

' Use case relationships
UC3 .> UC3a : <<include>>
UC3 .> BC1 : <<include>>
UC3 .> BC2 : <<include>>
UC3 .> BC3 : <<include>>
UC6 .> BC4 : <<include>>
UC7 .> BC5 : <<include>>
UC7 .> UC8 : <<extend>>\n[score >= 70%]
UC7 .> BC6 : <<include>>
UC1 .> BC7 : <<include>>
UC2 .> BC7 : <<include>>

' AI interactions
BC1 --> AI
BC2 --> AI
BC4 --> AI

' External systems
BC3 --> YT
BC7 --> DB
BC6 --> DB

note right of UC8
  Automatically unlocks
  next course when user
  scores >= 70%
end note

note bottom of BC2
  AI generates 3-5 step
  learning path based
  on user goal
end note

@enduml
```

### Mermaid Code:
```mermaid
graph TB
    %% Actors
    User((Learner))
    AI[LLaMA 3.3 AI]
    YT[YouTube API]
    DB[(PostgreSQL)]
    
    %% Main Use Cases
    UC1[Register Account]
    UC2[Login]
    UC3[Create Learning Roadmap]
    UC3a[Select Course Platform]
    UC4[View Roadmap Progress]
    UC5[Access Unlocked Course]
    UC6[Take Assessment]
    UC7[Submit Assessment]
    UC8[Unlock Next Course]
    UC9[View Assessment Results]
    UC10[Complete Roadmap]
    UC11[Logout]
    
    %% Backend Processes
    BC1[Validate Query]
    BC2[Generate Roadmap]
    BC3[Fetch Course Links]
    BC4[Generate Assessment]
    BC5[Calculate Score]
    BC6[Update Progress]
    BC7[Store User Data]
    
    %% User Connections
    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
    User --> UC5
    User --> UC6
    User --> UC7
    User --> UC9
    User --> UC10
    User --> UC11
    
    %% Use Case Dependencies
    UC3 -.include.-> UC3a
    UC3 -.include.-> BC1
    UC3 -.include.-> BC2
    UC3 -.include.-> BC3
    UC6 -.include.-> BC4
    UC7 -.include.-> BC5
    UC7 -.extend.-> UC8
    UC7 -.include.-> BC6
    UC1 -.include.-> BC7
    UC2 -.include.-> BC7
    
    %% External Systems
    BC1 --> AI
    BC2 --> AI
    BC4 --> AI
    BC3 --> YT
    BC6 --> DB
    BC7 --> DB
    
    style User fill:#e1f5ff
    style AI fill:#fff4e1
    style YT fill:#ffe1e1
    style DB fill:#e1ffe1
```

---

## 5. COMPONENT DIAGRAM

### PlantUML Code:
```plantuml
@startuml
!theme plain

package "Client Tier" {
    component [Next.js Frontend] as FE {
        component [Pages\n(Login, Register, Dashboard)] as Pages
        component [Components\n(Navbar, CourseCard, Modal)] as Comps
        component [Auth Context] as Context
        component [API Client] as APIClient
        component [TypeScript Types] as Types
    }
}

package "Application Tier" {
    component [FastAPI Backend] as BE {
        component [Main App] as Main
        component [Auth Router] as AuthRouter
        component [CORS Middleware] as CORS
        component [JWT Security] as JWT
    }
    
    component [AI Agent] as AI {
        component [RoadmapAgent] as RAgent
        component [LangChain Framework] as LC
        component [Groq API Client] as Groq
        component [YouTube Search Tool] as YTTool
    }
    
    component [Business Logic] as BL {
        component [Progress Service] as PS
        component [Pydantic Models] as PM
    }
}

package "Data Tier" {
    database [PostgreSQL\n(Neon Serverless)] as DB {
        component [Users Table] as TUsers
        component [Roadmaps Table] as TRoadmaps
        component [Courses Table] as TCourses
        component [Assessments Table] as TAssess
    }
    
    component [SQLAlchemy ORM] as ORM
}

package "External Services" {
    cloud [Groq Cloud\n(LLaMA 3.3-70B)] as GroqCloud
    cloud [YouTube Data API v3] as YTAPI
}

' Connections
Pages --> Comps : uses
Pages --> Context : auth state
Pages --> APIClient : API calls
APIClient --> Types : type safety

FE --> BE : HTTPS/JSON
APIClient -down-> Main : REST API

Main --> CORS : through
Main --> AuthRouter : routes
Main --> RAgent : AI calls
Main --> PS : business logic

AuthRouter --> JWT : security
RAgent --> LC : framework
LC --> Groq : LLM interface
RAgent --> YTTool : search
PS --> ORM : database ops

Groq --> GroqCloud : API requests
YTTool --> YTAPI : search requests

ORM --> DB : SQL queries
ORM --> TUsers : manage
ORM --> TRoadmaps : manage
ORM --> TCourses : manage
ORM --> TAssess : manage

note right of FE
  - React 18
  - TypeScript
  - Tailwind CSS
  - Context API
end note

note right of BE
  - Python 3.12
  - FastAPI
  - Async/await
  - OpenAPI docs
end note

note right of AI
  - LangChain 0.3+
  - Groq integration
  - JSON parsing
  - Parallel processing
end note

note bottom of DB
  - PostgreSQL 15+
  - ACID compliance
  - Serverless
  - Auto-scaling
end note

@enduml
```

---

## 6. DEPLOYMENT DIAGRAM

### PlantUML Code:
```plantuml
@startuml
!theme plain

node "User's Browser" as Browser {
    artifact "Next.js App\n(React + TypeScript)" as NextApp
    artifact "Tailwind CSS" as CSS
}

cloud "Vercel Edge Network" as Vercel {
    node "Frontend Server" as FEServer {
        artifact "Next.js Build" as Build
        artifact "Static Assets" as Static
    }
}

cloud "Railway Cloud" as Railway {
    node "Backend Server\n(Python 3.12)" as BEServer {
        artifact "FastAPI App" as FastAPIArtifact
        artifact "Uvicorn ASGI" as Uvicorn
    }
}

cloud "Neon Serverless" as Neon {
    database "PostgreSQL 15" as PGDB {
        storage "Users Data" as UserData
        storage "Roadmaps Data" as RoadmapData
        storage "Courses Data" as CourseData
    }
}

cloud "Groq Cloud" as GroqCloud {
    node "LPU Inference Engine" as LPU {
        artifact "LLaMA 3.3-70B Model" as LLaMA
    }
}

cloud "Google Cloud" as GCloud {
    node "YouTube Services" as YTServices {
        artifact "Data API v3" as YTAPI
    }
}

' Deployment connections
Browser -down-> Vercel : HTTPS
Vercel -down-> Railway : REST API\nHTTPS
Railway -down-> Neon : SQL\nPostgreSQL Protocol
Railway -down-> GroqCloud : HTTPS\nGroq API
Railway -down-> GCloud : HTTPS\nYouTube API

FEServer -down-> Build : serves
Build -down-> Static : includes

BEServer -down-> FastAPIArtifact : runs
FastAPIArtifact -down-> Uvicorn : deployed on

PGDB -down-> UserData : stores
PGDB -down-> RoadmapData : stores
PGDB -down-> CourseData : stores

LPU -down-> LLaMA : runs

YTServices -down-> YTAPI : exposes

note right of Vercel
  **Deployment:**
  - Auto-deploy from Git
  - Edge CDN
  - SSL/TLS
  - DDoS protection
end note

note right of Railway
  **Features:**
  - Auto-scaling
  - Health checks
  - Log streaming
  - Environment variables
end note

note bottom of Neon
  **Configuration:**
  - Serverless PostgreSQL
  - Auto-pause
  - Connection pooling
  - Daily backups
end note

note left of GroqCloud
  **Performance:**
  - <500ms inference
  - 128K context
  - 10 req/min (free tier)
end note

@enduml
```

### Mermaid Code:
```mermaid
graph TB
    subgraph Browser["User's Browser"]
        NextApp[Next.js Application]
        CSS[Tailwind CSS]
    end
    
    subgraph Vercel["Vercel Edge Network"]
        FE[Frontend Server<br/>Next.js Build]
        Static[Static Assets]
    end
    
    subgraph Railway["Railway Cloud Platform"]
        BE[Backend Server<br/>FastAPI + Uvicorn]
        Env[Environment Variables]
    end
    
    subgraph Neon["Neon Serverless PostgreSQL"]
        DB[(PostgreSQL 15<br/>Users, Roadmaps, Courses)]
    end
    
    subgraph Groq["Groq Cloud"]
        LLM[LLaMA 3.3-70B<br/>Inference Engine]
    end
    
    subgraph YouTube["Google Cloud"]
        YT[YouTube Data API v3]
    end
    
    Browser -->|HTTPS| Vercel
    Vercel -->|REST API<br/>HTTPS| Railway
    Railway -->|SQL Protocol| Neon
    Railway -->|Groq API<br/>HTTPS| Groq
    Railway -->|YouTube API<br/>HTTPS| YouTube
    
    FE -.-> Static
    BE -.-> Env
    
    style Browser fill:#e1f5ff
    style Vercel fill:#ffe1e1
    style Railway fill:#e1ffe1
    style Neon fill:#fff4e1
    style Groq fill:#f0e1ff
    style YouTube fill:#ffe1f0
```

---

## 7. ACTIVITY DIAGRAM - Complete User Journey

### PlantUML Code:
```plantuml
@startuml
!theme plain
title Complete User Journey

start

:Open Platform Website;

if (Has Account?) then (yes)
  :Click Login;
  :Enter Email & Password;
  if (Credentials Valid?) then (yes)
    :Receive JWT Token;
  else (no)
    :Show Error Message;
    stop
  endif
else (no)
  :Click Register;
  :Enter Name, Email, Password;
  if (Email Already Exists?) then (yes)
    :Show Error;
    stop
  else (no)
    :Hash Password (bcrypt);
    :Create User Record;
    :Auto-login;
  endif
endif

:Navigate to Dashboard;

if (Has Existing Roadmap?) then (yes)
  :Load Progress from DB;
  :Display Roadmap;
else (no)
  :Show Roadmap Creation Form;
  :Enter Learning Goal;
  :Select Platform (YouTube/Udemy/etc);
  :Click "Generate Roadmap";
  
  partition "AI Processing" {
    :Validate Query (Educational?);
    if (Educational?) then (yes)
      :Send to LLaMA 3.3;
      :Generate 3-5 Course Steps;
      :Normalize JSON Response;
      
      fork
        :Fetch YouTube Links;
      fork again
        :Generate Platform URLs;
      end fork
      
      :Save to Database;
      :Unlock First Course;
    else (no)
      :Show Error Message;
      stop
    endif
  }
  
  :Display Generated Roadmap;
endif

while (All Courses Completed?) is (no)
  :Select Unlocked Course;
  
  if (Want to Watch Course?) then (yes)
    :Click Course Link;
    :Open Platform (YouTube/Udemy/etc);
    :Study Course Material;
  endif
  
  :Click "Take Assessment";
  
  partition "Assessment" {
    :Fetch AI-Generated Questions;
    :Display Question 1 of 5;
    
    repeat
      :Read Question;
      :Select Answer;
      :Click Next;
    repeat while (More Questions?) is (yes)
    ->no;
    
    :Calculate Score;
    :Submit to Backend;
    
    if (Score >= 70%?) then (yes)
      :Mark Course Complete;
      :Unlock Next Course;
      :Show Success Message;
    else (no)
      :Show Retry Message;
      :Display Correct Answers;
      note right
        User can retake
        assessment multiple times
      end note
    endif
  }
  
  :View Updated Roadmap;
endwhile (yes)

:Show Completion Celebration;
:Display Certificate/Badge;

if (Want New Roadmap?) then (yes)
  :Click "Create New Roadmap";
  backward :Enter Learning Goal;
else (no)
  :Click Logout;
  :Clear JWT Token;
  stop
endif

@enduml
```

### Mermaid Code:
```mermaid
flowchart TD
    Start([Start: Open Platform]) --> HasAccount{Has Account?}
    
    HasAccount -->|Yes| Login[Login Page]
    HasAccount -->|No| Register[Register Page]
    
    Login --> EnterCreds[Enter Email & Password]
    EnterCreds --> ValidCreds{Valid?}
    ValidCreds -->|No| ErrorLogin[Show Error]
    ErrorLogin --> End1([End])
    ValidCreds -->|Yes| GetToken[Receive JWT Token]
    
    Register --> EnterInfo[Enter Name, Email, Password]
    EnterInfo --> EmailExists{Email Exists?}
    EmailExists -->|Yes| ErrorReg[Show Error]
    ErrorReg --> End2([End])
    EmailExists -->|No| HashPwd[Hash Password bcrypt]
    HashPwd --> CreateUser[Create User Record]
    CreateUser --> AutoLogin[Auto-login]
    AutoLogin --> GetToken
    
    GetToken --> Dashboard[Navigate to Dashboard]
    
    Dashboard --> HasRoadmap{Has Existing<br/>Roadmap?}
    HasRoadmap -->|Yes| LoadProgress[Load Progress]
    LoadProgress --> DisplayRoadmap[Display Roadmap]
    
    HasRoadmap -->|No| CreateForm[Show Creation Form]
    CreateForm --> EnterGoal[Enter Learning Goal]
    EnterGoal --> SelectPlatform[Select Platform]
    SelectPlatform --> Generate[Click Generate]
    
    Generate --> Validate{Educational<br/>Query?}
    Validate -->|No| ErrorQuery[Show Error]
    ErrorQuery --> End3([End])
    
    Validate -->|Yes| AI[Send to LLaMA 3.3]
    AI --> GenSteps[Generate 3-5 Steps]
    GenSteps --> Normalize[Normalize JSON]
    Normalize --> FetchLinks[Fetch Course Links]
    FetchLinks --> SaveDB[Save to Database]
    SaveDB --> UnlockFirst[Unlock First Course]
    UnlockFirst --> DisplayRoadmap
    
    DisplayRoadmap --> AllComplete{All Courses<br/>Complete?}
    AllComplete -->|Yes| Celebration[Show Completion]
    Celebration --> NewRoadmap{Want New<br/>Roadmap?}
    NewRoadmap -->|Yes| CreateForm
    NewRoadmap -->|No| Logout[Logout]
    Logout --> End4([End])
    
    AllComplete -->|No| SelectCourse[Select Unlocked Course]
    SelectCourse --> WatchCourse{Watch<br/>Course?}
    WatchCourse -->|Yes| OpenLink[Open Platform Link]
    OpenLink --> Study[Study Material]
    Study --> TakeAssessment[Click Take Assessment]
    WatchCourse -->|No| TakeAssessment
    
    TakeAssessment --> FetchQuestions[Fetch AI Questions]
    FetchQuestions --> ShowQ1[Show Question 1/5]
    ShowQ1 --> AnswerLoop[Answer Questions]
    AnswerLoop --> CalcScore[Calculate Score]
    CalcScore --> Submit[Submit to Backend]
    
    Submit --> PassedCheck{Score >= 70%?}
    PassedCheck -->|Yes| MarkComplete[Mark Course Complete]
    MarkComplete --> UnlockNext[Unlock Next Course]
    UnlockNext --> Success[Show Success]
    Success --> UpdateRoadmap[View Updated Roadmap]
    UpdateRoadmap --> AllComplete
    
    PassedCheck -->|No| ShowRetry[Show Retry Message]
    ShowRetry --> ShowAnswers[Display Correct Answers]
    ShowAnswers --> UpdateRoadmap
    
    style Start fill:#e1f5ff
    style End1 fill:#ffe1e1
    style End2 fill:#ffe1e1
    style End3 fill:#ffe1e1
    style End4 fill:#ffe1e1
    style AI fill:#fff4e1
    style Celebration fill:#e1ffe1
```

---

## 8. STATE DIAGRAM - Course Status

### PlantUML Code:
```plantuml
@startuml
!theme plain
title Course Status State Machine

[*] --> Locked : Roadmap created\n(except first course)

Locked : is_locked = true
Locked : is_completed = false
Locked : User cannot access

state Locked {
    [*] --> WaitingForPrevious
    WaitingForPrevious : Monitoring previous course
}

Locked --> Unlocked : Previous course\ncompleted with score >= 70%

Unlocked : is_locked = false
Unlocked : is_completed = false
Unlocked : User can access

state Unlocked {
    [*] --> Available
    Available --> TakingAssessment : User clicks\n"Take Assessment"
    TakingAssessment --> AnsweringQuestions : Questions loaded
    AnsweringQuestions --> Submitting : All questions answered
    Submitting --> Evaluating : Score calculated
    Evaluating --> Available : Score < 70%\n(Can retake)
    Evaluating --> ReadyToComplete : Score >= 70%
}

Unlocked --> Completed : Assessment passed\n(score >= 70%)

Completed : is_locked = false
Completed : is_completed = true
Completed : Next course unlocked

state Completed {
    [*] --> Done
    Done : User can review\nmaterials anytime
}

Completed --> [*] : Course remains\nin completed state

note right of Locked
  User sees:
  - 🔒 Locked badge
  - Disabled buttons
  - Gray styling
end note

note right of Unlocked
  User sees:
  - No lock icon
  - "Take Assessment" button
  - Course link active
end note

note right of Completed
  User sees:
  - ✅ Completed badge
  - Green border
  - Can review materials
end note

@enduml
```

### Mermaid Code:
```mermaid
stateDiagram-v2
    [*] --> Locked: Roadmap created
    
    state Locked {
        [*] --> WaitingForPrevious
        WaitingForPrevious: is_locked = true
        WaitingForPrevious: Monitoring previous course
    }
    
    state Unlocked {
        [*] --> Available
        Available --> TakingAssessment: Click "Take Assessment"
        TakingAssessment --> AnsweringQuestions: Load questions
        AnsweringQuestions --> Submitting: Answer all
        Submitting --> Evaluating: Calculate score
        Evaluating --> Available: Score < 70% (Retry)
        Evaluating --> ReadyToComplete: Score >= 70%
    }
    
    state Completed {
        [*] --> Done
        Done: is_completed = true
        Done: Can review anytime
    }
    
    Locked --> Unlocked: Previous completed\n(score >= 70%)
    Unlocked --> Completed: Assessment passed
    Completed --> [*]: Remains completed
    
    note right of Locked
        User sees 🔒 badge
        Buttons disabled
    end note
    
    note right of Unlocked
        "Take Assessment" enabled
        Course link active
    end note
    
    note right of Completed
        ✅ Completed badge
        Next course unlocked
    end note
```

---

## 9. DATA FLOW DIAGRAM

### Level 0 (Context Diagram)
```mermaid
graph LR
    User((User/Learner))
    System[Intelligent Course<br/>Recommendation<br/>Platform]
    LLM[LLaMA 3.3<br/>AI Model]
    YouTube[YouTube<br/>Platform]
    Udemy[Udemy<br/>Platform]
    
    User -->|Learning Goals| System
    System -->|Personalized Roadmaps| User
    System -->|AI Prompts| LLM
    LLM -->|Roadmaps & Assessments| System
    System -->|Search Requests| YouTube
    YouTube -->|Course Links| System
    System -->|Search URLs| Udemy
    
    style System fill:#e1f5ff
    style LLM fill:#fff4e1
```

### Level 1 (Main Processes)
```mermaid
graph TB
    User((User))
    
    P1[1.0<br/>User Authentication]
    P2[2.0<br/>Roadmap Generation]
    P3[3.0<br/>Progress Tracking]
    P4[4.0<br/>Assessment Management]
    
    D1[(User Database)]
    D2[(Roadmap Database)]
    D3[(Course Database)]
    
    AI[AI Model]
    External[External Platforms]
    
    User -->|Credentials| P1
    P1 -->|JWT Token| User
    P1 <-->|User Data| D1
    
    User -->|Learning Goal + Platform| P2
    P2 -->|AI Request| AI
    AI -->|Generated Structure| P2
    P2 -->|Link Requests| External
    External -->|Course URLs| P2
    P2 -->|Roadmap Data| D2
    P2 -->|Course Data| D3
    P2 -->|Roadmap| User
    
    User -->|View Progress| P3
    P3 <-->|Query| D2
    P3 <-->|Query| D3
    P3 -->|Progress Data| User
    
    User -->|Take Assessment| P4
    P4 -->|Generate Quiz| AI
    AI -->|Questions| P4
    P4 -->|Assessment| User
    User -->|Answers & Score| P4
    P4 -->|Update| D3
    P4 -->|Results| User
    P4 -->|Unlock Signal| P3
```

---

**END OF UML DIAGRAMS**

These diagrams cover all major aspects needed for your thesis:
✅ Class Diagram (complete system structure)
✅ Sequence Diagrams (roadmap & assessment flows)
✅ Use Case Diagram (user interactions)
✅ Component Diagram (system architecture)
✅ Deployment Diagram (infrastructure)
✅ Activity Diagram (complete user journey)
✅ State Diagram (course states)
✅ Data Flow Diagrams (Level 0 & 1)

You can copy any of these into:
- **PlantUML**: Online editors like plantuml.com
- **Mermaid**: GitHub, Notion, or mermaid.live
- **LaTeX**: Using tikz-uml or plantuml packages
- **Word/PowerPoint**: Generate SVG/PNG and insert

Would you like me to:
1. Generate additional diagrams (ER diagram variations, etc)?
2. Create the remaining thesis sections (AI Integration, Testing, Challenges, etc)?
3. Export these in specific formats?