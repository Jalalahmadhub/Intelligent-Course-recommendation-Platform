'use client';

import { useState } from 'react';
import { Course, Assessment } from '@/types';
import { courseAPI } from '@/lib/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, CheckCircle, Lock, ChevronRight, X, Loader2, Award, Info, ArrowRight } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  onComplete: () => void;
}

export default function CourseCard({ course, onComplete }: CourseCardProps) {
  const [showAssessment, setShowAssessment] = useState(false);
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [loadingAssessment, setLoadingAssessment] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ passed: boolean; score: number } | null>(null);
  const [hasEngaged, setHasEngaged] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStartAssessment = async () => {
    setError(null);
    if (!hasEngaged && !course.is_completed) {
      if (!confirm("Have you reviewed the course material? It's highly recommended to Engage Intel before taking the test.")) {
        return;
      }
    }
    setLoadingAssessment(true);
    try {
      const data = await courseAPI.getAssessment(course.id);
      if (!data || !data.questions || data.questions.length === 0) {
        throw new Error('Assessment data is corrupted or empty');
      }
      setAssessment(data);
      setShowAssessment(true);
    } catch (err: unknown) {
      console.error('Failed to load assessment:', err);
      setError(err instanceof Error ? err.message : 'Failed to initialize assessment terminal');
      alert(err instanceof Error ? err.message : 'System Error: Assessment module offline');
    } finally {
      setLoadingAssessment(false);
    }
  };

  const handleSubmitAssessment = async () => {
    if (!assessment) return;
    setError(null);
    setSubmitting(true);
    
    try {
      let correctCount = 0;
      assessment.questions.forEach((q) => {
        if (answers[q.id] === q.correct_answer) {
          correctCount++;
        }
      });

      const score = (correctCount / assessment.questions.length) * 100;
      const attempt = await courseAPI.submitAssessment(course.id, { score });
      setResult({ passed: attempt.passed, score: attempt.score });
      
      if (attempt.passed) {
        setTimeout(() => {
          setShowAssessment(false);
          onComplete();
        }, 3000);
      }
    } catch (err: unknown) {
      console.error('Failed to submit assessment:', err);
      setError(err instanceof Error ? err.message : 'Intel sync failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative">
      <motion.div
        whileHover={!course.is_locked ? { y: -5 } : {}}
        className={`glass-panel rounded-3xl p-6 transition-all duration-500 ${
          course.is_locked ? 'opacity-50 grayscale' : 'hover:border-cyber-blue/30'
        }`}
      >
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm ${
              course.is_completed ? 'bg-cyber-green text-cyber-black' : 
              course.is_locked ? 'bg-white/10 text-gray-500' : 'bg-cyber-blue/20 text-cyber-blue'
            }`}>
              {course.order}
            </div>
            <div className="uppercase tracking-[0.2em] text-[10px] font-black text-gray-500">Phase {course.order}</div>
          </div>
          {course.is_completed && (
            <div className="bg-cyber-green/10 text-cyber-green px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-cyber-green/20 flex items-center gap-1">
              <CheckCircle size={10} /> Accomplished
            </div>
          )}
        </div>

        <h3 className="text-xl font-bold mb-3 text-white leading-snug">{course.title}</h3>
        <p className="text-gray-400 text-sm mb-8 line-clamp-3 leading-relaxed">{course.description}</p>

        <div className="flex flex-col gap-3">
          {course.is_locked ? (
            <div className="flex items-center gap-2 text-gray-500 font-bold uppercase tracking-widest text-[10px] py-2">
              <Lock size={14} /> Security Clearance Required
            </div>
          ) : (
            <>
              <a
                href={course.youtube_url || `https://www.google.com/search?q=${encodeURIComponent(course.title)}+course`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setHasEngaged(true)}
                className={`w-full cyber-button py-3 text-[10px] flex items-center justify-center gap-2 ${
                  !hasEngaged && !course.is_completed ? 'animate-pulse shadow-[0_0_15px_rgba(0,212,255,0.3)]' : ''
                }`}
              >
                <Play size={12} fill="currentColor" /> Engage Intel
              </a>
              {!course.is_completed && (
                <button
                  onClick={handleStartAssessment}
                  disabled={loadingAssessment}
                  className="w-full cyber-button-outline py-3 text-[10px] flex items-center justify-center gap-2"
                >
                  {loadingAssessment ? <Loader2 className="animate-spin" size={12} /> : <ChevronRight size={12} />}
                  Validate Mastery
                </button>
              )}
            </>
          )}
        </div>
      </motion.div>

      {/* Assessment Modal */}
      <AnimatePresence>
        {showAssessment && assessment && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-cyber-black/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-panel w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-[2.5rem] flex flex-col relative"
            >
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink" />
              
              <div className="p-8 border-b border-white/5 flex justify-between items-center">
                <div>
                  <div className="uppercase tracking-[0.2em] text-[10px] font-black text-cyber-blue mb-1">Knowledge Validation</div>
                  <h2 className="text-2xl font-black tracking-tight">{course.title}</h2>
                </div>
                <button 
                  onClick={() => setShowAssessment(false)}
                  className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-8 overflow-y-auto custom-scrollbar flex-1 space-y-12">
                {error && (
                  <div className="p-4 rounded-xl bg-cyber-pink/10 border border-cyber-pink/20 text-cyber-pink text-xs font-bold text-center animate-pulse">
                    ⚠️ {error}
                  </div>
                )}
                {result ? (
                  <div className="text-center py-12">
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center mb-6 ${
                        result.passed ? 'bg-cyber-green text-cyber-black' : 'bg-cyber-pink text-white'
                      }`}
                    >
                      {result.passed ? <Award size={48} /> : <Info size={48} />}
                    </motion.div>
                    <h3 className="text-3xl font-black mb-2">{result.passed ? 'SUCCESS' : 'FAILURE'}</h3>
                    <p className="text-xl text-gray-400 mb-8 font-bold uppercase tracking-widest">Score: {result.score}%</p>
                    {result.passed ? (
                      <p className="text-cyber-green font-bold uppercase tracking-widest text-xs">Access Granted. Decrypting next phase...</p>
                    ) : (
                      <button
                        onClick={() => setResult(null)}
                        className="cyber-button px-8 py-3"
                      >
                        Retry Mission
                      </button>
                    )}
                  </div>
                ) : (
                  <>
                    {assessment.questions.map((q, idx) => (
                      <div key={q.id} className="space-y-6">
                        <div className="flex gap-4">
                          <div className="w-8 h-8 rounded-lg glass-panel flex items-center justify-center text-xs font-black text-gray-500 flex-shrink-0">
                            {idx + 1}
                          </div>
                          <p className="text-lg font-bold text-white leading-snug">{q.text}</p>
                        </div>
                        <div className="grid grid-cols-1 gap-3 ml-12">
                          {q.options.map((option) => (
                            <button
                              key={option}
                              onClick={() => setAnswers({ ...answers, [q.id]: option })}
                              className={`text-left p-4 rounded-2xl border-2 transition-all duration-300 font-semibold ${
                                answers[q.id] === option
                                  ? 'border-cyber-blue bg-cyber-blue/10 text-white shadow-lg shadow-cyber-blue/20'
                                  : 'border-white/5 hover:border-white/10 text-gray-400 hover:text-gray-200 bg-white/2'
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>

              {!result && (
                <div className="p-8 border-t border-white/5 flex justify-end">
                  <button
                    onClick={handleSubmitAssessment}
                    disabled={submitting || Object.keys(answers).length < assessment.questions.length}
                    className="cyber-button px-12 py-4 text-sm disabled:opacity-50 flex items-center gap-2"
                  >
                    {submitting ? <Loader2 className="animate-spin" size={18} /> : <>Submit Intel <ArrowRight size={18} /></>}
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
