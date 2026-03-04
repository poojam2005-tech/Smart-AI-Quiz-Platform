import React from 'react';

export const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center text-white">
          <h1 className="text-6xl font-bold mb-6">Welcome to QuizAI 🧠</h1>
          <p className="text-2xl mb-8">AI-Powered Smart Quiz Platform</p>
          <p className="text-lg mb-12 max-w-2xl mx-auto">
            Test your knowledge with intelligent quizzes, generate questions from documents using AI, track your progress, and compete on leaderboards.
          </p>

          <div className="flex gap-4 justify-center">
            <a href="/register" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:shadow-lg transition">
              Get Started
            </a>
            <a href="/login" className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-blue-600 transition">
              Login
            </a>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white bg-opacity-10 backdrop-blur text-white p-6 rounded-lg">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-bold mb-2">7 Categories</h3>
            <p>General Knowledge, Science, Math, Social Studies, CS, Current Affairs, Logic</p>
          </div>

          <div className="bg-white bg-opacity-10 backdrop-blur text-white p-6 rounded-lg">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold mb-2">AI Questions</h3>
            <p>Upload PDF, DOCX, or TXT files to generate unlimited AI-powered MCQs</p>
          </div>

          <div className="bg-white bg-opacity-10 backdrop-blur text-white p-6 rounded-lg">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-2">Analytics</h3>
            <p>Track your progress, view detailed analytics, and compete on leaderboards</p>
          </div>
        </div>
      </div>
    </div>
  );
};
