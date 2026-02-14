'use client';

import { useState, useEffect } from 'react';
import { courseAPI } from '@/lib/api';
import { Assessment, Question } from '@/types';

interface AssessmentModalProps {
  courseId: number;
  courseTitle: string;
  onClose: () => void;
  onComplete: () => void;
}

export default function AssessmentModal({
  courseId,
  courseTitle,
  onClose,
  onComplete,
}: AssessmentModalProps) {
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    courseAPI
      .getAssessment(courseId)
      .then((data) => {
        setAssessment(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error loading assessment:', error);
        alert('Failed to load assessment');
        onClose();
      });
  }, [courseId, onClose]);

  const handleAnswerSelect = (questionId: number, answer: string) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const handleNext = () => {
    if (assessment && currentQuestion < assessment.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = async () => {
    if (!assessment) return;

    // Calculate score
    let correctAnswers = 0;
    assessment.questions.forEach((q) => {
      if (answers[q.id] === q.correct_answer) {
        correctAnswers++;
      }
    });

    const finalScore = (correctAnswers / assessment.questions.length) * 100;
    setScore(finalScore);
    setShowResults(true);

    // Submit to backend
    setSubmitting(true);
    try {
      await courseAPI.submitAssessment(courseId, { score: finalScore });
      if (finalScore >= 70) {
        onComplete();
      }
    } catch (error) {
      console.error('Error submitting assessment:', error);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-center">Loading assessment...</p>
        </div>
      </div>
    );
  };

  if (!assessment) return null;

  if (showResults) {
    const passed = score >= 70;
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col">
          {/* Header - Fixed */}
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold mb-4 text-center">
              Assessment Results
            </h2>
            <div
              className={`text-6xl font-bold text-center mb-4 ${
                passed ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {score.toFixed(0)}%
            </div>
            <p className="text-center text-lg">
              {passed
                ? '🎉 Congratulations! You passed the assessment!'
                : '😔 You need 70% to pass. Please review the material and try again.'}
            </p>
          </div>

          {/* Results - Scrollable */}
          <div className="flex-1 overflow-y-auto p-6">
            <h3 className="font-semibold text-lg mb-4">Question Review:</h3>
            <div className="space-y-4">
              {assessment.questions.map((q, idx) => {
                const userAnswer = answers[q.id];
                const isCorrect = userAnswer === q.correct_answer;
                return (
                  <div
                    key={q.id}
                    className={`p-4 rounded-lg border-2 ${
                      isCorrect 
                        ? 'bg-green-50 border-green-200' 
                        : 'bg-red-50 border-red-200'
                    }`}
                  >
                    <div className="flex items-start gap-2 mb-2">
                      <span className={`text-2xl ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                        {isCorrect ? '✓' : '✗'}
                      </span>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800 mb-2">
                          {idx + 1}. {q.text}
                        </p>
                        <div className="space-y-2">
                          <p className={`text-sm font-medium ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                            Your answer: <span className="font-bold">{userAnswer || 'Not answered'}</span>
                          </p>
                          {!isCorrect && (
                            <p className="text-sm font-medium text-green-700">
                              Correct answer: <span className="font-bold">{q.correct_answer}</span>
                            </p>
                          )}
                          <div className="bg-white bg-opacity-50 p-3 rounded border border-gray-200 mt-2">
                            <p className="text-sm text-gray-700">
                              <span className="font-semibold">Explanation:</span> {q.explanation}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer - Fixed */}
          <div className="p-6 border-t border-gray-200">
            <button
              onClick={onClose}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = assessment.questions[currentQuestion];
  const allAnswered = assessment.questions.every((q) => answers[q.id]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">{courseTitle} - Assessment</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>
              Question {currentQuestion + 1} of {assessment.questions.length}
            </span>
            <span>
              {Object.keys(answers).length} / {assessment.questions.length}{' '}
              answered
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{
                width: `${
                  ((currentQuestion + 1) / assessment.questions.length) * 100
                }%`,
              }}
            ></div>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4">{question.text}</h3>
          <div className="space-y-3">
            {question.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswerSelect(question.id, option)}
                className={`w-full text-left p-4 rounded-lg border-2 transition ${
                  answers[question.id] === option
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <span className="font-semibold mr-2">
                  {String.fromCharCode(65 + idx)}.
                </span>
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-6 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          {currentQuestion < assessment.questions.length - 1 ? (
            <button
              onClick={handleNext}
              className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!allAnswered || submitting}
              className="px-6 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Submitting...' : 'Submit Assessment'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
