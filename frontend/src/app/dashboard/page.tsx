'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { roadmapAPI } from '@/lib/api';
import { Roadmap } from '@/types';
import CourseCard from '@/components/CourseCard';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, LogOut, Target, Youtube, Book, Layout, Loader2, Plus, Sparkles, RefreshCw, Trophy, Rocket } from 'lucide-react';

export default function DashboardPage() {
  const { user, logout, isLoading } = useAuth();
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
      setError(err instanceof Error ? err.message : 'Failed to create roadmap');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  if (isLoading || loadingProgress) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cyber-black">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 border-4 border-cyber-blue/20 rounded-full" />
            <div className="absolute inset-0 border-4 border-t-cyber-blue rounded-full animate-spin" />
            <Brain className="absolute inset-0 m-auto text-cyber-blue" size={32} />
          </div>
          <p className="text-xs font-black uppercase tracking-[0.3em] text-gray-500">Initializing Terminal...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const completedCount = roadmap?.courses.filter((c) => c.is_completed).length || 0;
  const totalCount = roadmap?.courses.length || 0;
  const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 w-full z-40 glass-panel border-b border-white/5 py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyber-blue to-cyber-purple flex items-center justify-center shadow-lg">
              <Brain className="text-white" size={24} />
            </div>
            <div>
              <div className="text-sm font-black tracking-tighter gradient-text uppercase leading-none">Command Center</div>
              <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{user.full_name}</div>
            </div>
          </Link>
          <div className="flex items-center gap-4">
             <button
              onClick={handleLogout}
              className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-gray-500 hover:text-cyber-pink hover:border-cyber-pink/30 transition-all"
              title="Terminate Session"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-2">
            Welcome back, <span className="text-cyber-blue">{user.full_name.split(' ')[0]}</span>
          </h1>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Awaiting mission parameters</p>
        </motion.div>

        {!roadmap ? (
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-panel rounded-[3rem] p-10 md:p-16 text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink" />
              
              <div className="mb-12">
                <div className="w-20 h-20 rounded-3xl bg-cyber-blue/10 flex items-center justify-center mx-auto mb-6 text-cyber-blue">
                  <Target size={40} />
                </div>
                <h2 className="text-3xl font-black uppercase tracking-tight mb-4">Initialize New Roadmap</h2>
                <p className="text-gray-400 font-medium max-w-md mx-auto">
                  Deploy our AI architect to construct a high-precision learning path for your specific goals.
                </p>
              </div>

              {error && (
                <div className="mb-8 p-4 rounded-2xl bg-cyber-pink/10 border border-cyber-pink/20 text-cyber-pink text-sm font-bold">
                  {error}
                </div>
              )}

              <form onSubmit={handleCreateRoadmap} className="space-y-6 max-w-2xl mx-auto">
                <div className="relative group">
                  <input
                    type="text"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="e.g., Master Full Stack Web Development with React"
                    className="cyber-input w-full py-6 px-8 text-xl text-center placeholder:text-gray-600 border-white/5"
                    required
                    disabled={loading}
                  />
                  <div className="absolute inset-0 rounded-xl bg-cyber-blue/5 opacity-0 group-focus-within:opacity-100 pointer-events-none transition-opacity" />
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  <span className="w-full text-xs font-black uppercase tracking-widest text-gray-500 text-center mb-2">Intel Source Selection:</span>
                  {[
                    { id: 'dataset', icon: <Layout size={16} />, label: 'Local Dataset' },
                    { id: 'youtube', icon: <Youtube size={16} />, label: 'YouTube' },
                    { id: 'udemy', icon: <Book size={16} />, label: 'Udemy' },
                    { id: 'coursera', icon: <Sparkles size={16} />, label: 'Coursera' },
                    { id: 'edx', icon: <Brain size={16} />, label: 'edX' },
                    { id: 'freecodecamp', icon: <Rocket size={16} />, label: 'freeCodeCamp' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSource(s.id)}
                      className={`flex items-center gap-2 px-5 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                        source === s.id 
                        ? 'bg-cyber-blue text-cyber-black shadow-lg shadow-cyber-blue/20' 
                        : 'glass-panel text-gray-500 hover:text-white'
                      }`}
                    >
                      {s.icon} {s.label}
                    </button>
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={loading || !goal}
                  className="cyber-button w-full py-6 text-xl flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={24} />
                      Synthesizing Path...
                    </>
                  ) : (
                    <>
                      Deploy Mission <RefreshCw size={24} />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-12 pt-12 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { icon: '🐍', text: 'Python Mastery', goal: 'I want to learn Python programming' },
                  { icon: '🌐', text: 'Frontend Dev', goal: 'I want to master web development' },
                  { icon: '📊', text: 'Data Science', goal: 'I want to learn data science' },
                ].map((preset, i) => (
                  <button
                    key={i}
                    onClick={() => setGoal(preset.goal)}
                    className="flex items-center gap-3 p-4 rounded-2xl glass-panel hover:border-cyber-blue/30 transition-all text-left"
                  >
                    <span className="text-2xl">{preset.icon}</span>
                    <span className="text-xs font-black uppercase tracking-widest text-gray-400">{preset.text}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Roadmap Overview */}
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 glass-panel rounded-[2.5rem] p-10 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-blue to-cyber-purple" />
                <div className="flex flex-col md:flex-row justify-between gap-8 mb-10">
                  <div>
                    <div className="uppercase tracking-[0.3em] text-[10px] font-black text-cyber-blue mb-2">Active Objective</div>
                    <h2 className="text-4xl font-black tracking-tighter uppercase">{roadmap.topic}</h2>
                  </div>
                  <button
                    onClick={() => {
                      if (confirm('Terminate current mission and deploy new parameters?')) {
                        setRoadmap(null);
                      }
                    }}
                    className="cyber-button-outline py-3 px-6 text-xs h-fit"
                  >
                    New Mission
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <div className="text-xs font-black uppercase tracking-widest text-gray-500">Global Mastery Progress</div>
                    <div className="text-2xl font-black text-white">{Math.round(progressPercent)}%</div>
                  </div>
                  <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden p-1 border border-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent}%` }}
                      className="h-full bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-green rounded-full shadow-[0_0_15px_rgba(0,212,255,0.5)]"
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-600">
                    <span>{completedCount} Phases Cleared</span>
                    <span>{totalCount} Total Phases</span>
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-[2.5rem] p-10 flex flex-col justify-center items-center text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-cyber-green" />
                <div className={`w-20 h-20 rounded-3xl mb-6 flex items-center justify-center ${progressPercent === 100 ? 'bg-cyber-green text-cyber-black shadow-lg shadow-cyber-green/20' : 'bg-white/5 text-gray-500'}`}>
                  {progressPercent === 100 ? <Trophy size={40} /> : <Book size={40} />}
                </div>
                {progressPercent === 100 ? (
                  <>
                    <h3 className="text-2xl font-black uppercase mb-2">Mission Success</h3>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Global mastery achieved</p>
                  </>
                ) : (
                  <>
                    <h3 className="text-2xl font-black uppercase mb-2">Next Phase</h3>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Awaiting clearing of current level</p>
                  </>
                )}
              </div>
            </div>

            {/* Course Grid */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px flex-1 bg-white/5" />
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass-panel border-white/10">
                  <Layout size={14} className="text-cyber-blue" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Path Sequence</span>
                </div>
                <div className="h-px flex-1 bg-white/5" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {roadmap.courses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    onComplete={loadUserProgress}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
