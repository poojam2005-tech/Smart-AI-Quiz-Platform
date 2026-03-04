import React from 'react';
import { useNavigate } from 'react-router-dom';

export const ResultSummary = ({ score, totalQuestions, timeTaken, category }) => {
  const navigate = useNavigate();
  const percentage = Math.round((score / totalQuestions) * 100);

  let feedback = '';
  if (percentage >= 80) feedback = '🎉 Excellent! Keep it up!';
  else if (percentage >= 60) feedback = '👍 Good job! Practice more!';
  else if (percentage >= 40) feedback = '😊 Average! You can do better!';
  else feedback = '📚 Keep learning!';

  return (
    <div className="card max-w-md mx-auto">
      <h2 className="text-3xl font-bold text-center mb-4">Quiz Complete! 🎊</h2>

      <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6 mb-6">
        <div className="text-center">
          <div className="text-5xl font-bold text-blue-600 mb-2">{percentage}%</div>
          <div className="text-lg font-semibold text-gray-700">
            {score} out of {totalQuestions} correct
          </div>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-gray-700">
          <span>Category:</span>
          <span className="font-semibold">{category}</span>
        </div>
        <div className="flex justify-between text-gray-700">
          <span>Time Taken:</span>
          <span className="font-semibold">{Math.floor(timeTaken / 60)}m {timeTaken % 60}s</span>
        </div>
      </div>

      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 rounded">
        <p className="text-gray-800 font-semibold">{feedback}</p>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => navigate('/dashboard')}
          className="btn-secondary flex-1"
        >
          Back to Dashboard
        </button>
        <button
          onClick={() => navigate('/dashboard')}
          className="btn-primary flex-1"
        >
          Try Another Quiz
        </button>
      </div>
    </div>
  );
};
