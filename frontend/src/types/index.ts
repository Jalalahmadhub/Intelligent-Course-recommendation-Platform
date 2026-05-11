// User and Auth Types
export interface User {
  id: number;
  full_name: string;
  email: string;
  created_at?: string;
}

export interface LoginCredentials {
  username: string; // email
  password: string;
}

export interface RegisterData {
  full_name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
}

// Course and Roadmap Types
export interface Course {
  id: number;
  title: string;
  description: string;
  youtube_url: string | null;
  order: number;
  is_locked: boolean;
  is_completed: boolean;
}

export interface Roadmap {
  id: number;
  topic: string;
  target_role?: string;
  difficulty?: string;
  courses: Course[];
}

export interface RoadmapRequest {
  goal: string;
  source?: string; // youtube, udemy, coursera, edx, freecodecamp
}

// Assessment Types
export interface Question {
  id: number;
  text: string;
  options: string[];
  correct_answer: string;
  explanation: string;
}

export interface Assessment {
  course_title: string;
  questions: Question[];
}

export interface AssessmentSubmit {
  score: number;
}

export interface AssessmentAttempt {
  id: number;
  course_id: number;
  score: number;
  passed: boolean;
  timestamp: string;
}

// Progress Types
export interface UserProgress {
  roadmap: Roadmap | null;
}
