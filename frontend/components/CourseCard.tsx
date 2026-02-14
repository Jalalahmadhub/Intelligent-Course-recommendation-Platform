'use client';

import { Course } from '@/types';
import { useState } from 'react';
import { courseAPI } from '@/lib/api';
import AssessmentModal from './AssessmentModal';

interface CourseCardProps {
  course: Course;
  onComplete: () => void;
}

export default function CourseCard({ course, onComplete }: CourseCardProps) {
  const [showAssessment, setShowAssessment] = useState(false);

  const handleStartAssessment = () => {
    if (!course.is_locked) {
      setShowAssessment(true);
    }
  };

  return (
    <>
      <div
        className={`bg-white rounded-lg shadow-md p-6 border-2 ${
          course.is_locked
            ? 'border-gray-300 opacity-60'
            : course.is_completed
            ? 'border-green-500'
            : 'border-blue-500'
        }`}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                Step {course.order}
              </span>
              {course.is_locked && (
                <span className="text-gray-500 text-sm">🔒 Locked</span>
              )}
              {course.is_completed && (
                <span className="text-green-600 text-sm">✅ Completed</span>
              )}
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {course.title}
            </h3>
            <p className="text-gray-600 mb-4">{course.description}</p>
          </div>
        </div>

        <div className="space-y-3">
          {course.youtube_url && (
            <a
              href={course.youtube_url}
              target="_blank"
              rel="noopener noreferrer"
              className={`block w-full text-center py-2 px-4 rounded-lg transition ${
                course.is_locked
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-red-600 text-white hover:bg-red-700'
              }`}
            >
              📺 Watch Course
            </a>
          )}

          <button
            onClick={handleStartAssessment}
            disabled={course.is_locked || course.is_completed}
            className={`w-full py-2 px-4 rounded-lg transition ${
              course.is_locked || course.is_completed
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {course.is_completed ? '✓ Assessment Passed' : '📝 Take Assessment'}
          </button>
        </div>
      </div>

      {showAssessment && (
        <AssessmentModal
          courseId={course.id}
          courseTitle={course.title}
          onClose={() => setShowAssessment(false)}
          onComplete={onComplete}
        />
      )}
    </>
  );
}
