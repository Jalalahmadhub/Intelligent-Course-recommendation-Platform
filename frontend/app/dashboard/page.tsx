'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { roadmapAPI } from '@/lib/api';
import { Roadmap } from '@/types';
import CourseCard from '@/components/CourseCard';

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [goal, setGoal] = useState('');
  const [source, setSource] = useState('youtube');
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [loadingProgress, setLoadingProgress] = useState(true);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (user) {
      loadUserProgress();
    }
  }, [user]);

  const loadUserProgress = async () => {
    try {
      const progress = await roadmapAPI.getUserProgress();
      if (progress.roadmap) {
        setRoadmap(progress.roadmap);
      }
    } catch (err) {
      console.error('Failed to load progress:', err);
    } finally {
      setLoadingProgress(false);
    }
  };

  const handleCreateRoadmap = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const newRoadmap = await roadmapAPI.create({ goal, source });
      setRoadmap(newRoadmap);
      setGoal('');
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create roadmap';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleCourseComplete = () => {
    loadUserProgress();
  };

  if (isLoading || loadingProgress) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Welcome, {user.full_name}! 👋
          </h1>
          <p className="text-gray-600">
            Your personalized learning dashboard
          </p>
        </div>

        {/* Create Roadmap Section */}
        {!roadmap && (
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              🎯 What do you want to learn?
            </h2>
            <p className="text-gray-600 mb-6">
              Tell our AI what you want to master, and we'll create a personalized
              learning roadmap for you.
            </p>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                {error}
              </div>
            )}

            <form onSubmit={handleCreateRoadmap} className="space-y-4">
              <input
                type="text"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g., I want to learn Python programming"
                className="w-full px-6 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                required
                disabled={loading}
              />
              
              <div className="flex items-center gap-4">
                <label className="text-gray-700 font-medium">
                  📚 Choose Learning Platform:
                </label>
                <select
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                  disabled={loading}
                >
                  <option value="youtube">📺 YouTube</option>
                  <option value="udemy">🎓 Udemy</option>
                  <option value="coursera">📚 Coursera</option>
                  <option value="edx">🏫 edX</option>
                  <option value="freecodecamp">💻 freeCodeCamp</option>
                </select>
              </div>
              
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Generating...
                  </span>
                ) : (
                  'Generate Roadmap'
                )}
              </button>
            </form>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => setGoal('I want to learn Python programming')}
                className="text-left p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
              >
                <div className="text-2xl mb-2">🐍</div>
                <div className="font-semibold">Python Programming</div>
              </button>
              <button
                onClick={() => setGoal('I want to master web development')}
                className="text-left p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
              >
                <div className="text-2xl mb-2">🌐</div>
                <div className="font-semibold">Web Development</div>
              </button>
              <button
                onClick={() => setGoal('I want to learn data science')}
                className="text-left p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
              >
                <div className="text-2xl mb-2">📊</div>
                <div className="font-semibold">Data Science</div>
              </button>
            </div>
          </div>
        )}

        {/* Roadmap Display */}
        {roadmap && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Your Learning Roadmap
                </h2>
                <p className="text-xl text-gray-600">{roadmap.topic}</p>
              </div>
              <button
                onClick={() => {
                  if (confirm('Are you sure you want to create a new roadmap? This will replace your current progress.')) {
                    setRoadmap(null);
                  }
                }}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
              >
                New Roadmap
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Overall Progress</span>
                <span>
                  {roadmap.courses.filter((c) => c.is_completed).length} /{' '}
                  {roadmap.courses.length} courses completed
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all"
                  style={{
                    width: `${
                      (roadmap.courses.filter((c) => c.is_completed).length /
                        roadmap.courses.length) *
                      100
                    }%`,
                  }}
                ></div>
              </div>
            </div>

            {/* Course Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {roadmap.courses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onComplete={handleCourseComplete}
                />
              ))}
            </div>

            {/* Completion Message */}
            {roadmap.courses.every((c) => c.is_completed) && (
              <div className="mt-8 bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-500 rounded-lg p-6 text-center">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  Congratulations!
                </h3>
                <p className="text-gray-600 mb-4">
                  You've completed your entire learning roadmap for {roadmap.topic}!
                </p>
                <button
                  onClick={() => setRoadmap(null)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition"
                >
                  Start a New Learning Journey
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
