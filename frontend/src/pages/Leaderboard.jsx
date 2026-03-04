import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';

export const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [category, setCategory] = useState('');
  const [source, setSource] = useState('');
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const categories = [
    'General Knowledge',
    'Science',
    'Mathematics',
    'Social Studies',
    'Computer Science',
    'Current Affairs',
    'Logical Reasoning'
  ];

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }

    fetchLeaderboard();
  }, [isAuthenticated, navigate, category, source]);

  const fetchLeaderboard = async () => {
    setLoading(true);
    try {
      const params = {};
      if (category) params.category = category;
      if (source) params.source = source;

      const response = await API.get('/quiz/leaderboard', { params });
      setLeaderboard(response.data);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">🏆 Leaderboard</h1>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Filter by Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input-field"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Filter by Source</label>
            <select
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="input-field"
            >
              <option value="">All Sources</option>
              <option value="category">Category Quiz</option>
              <option value="document">Document Quiz</option>
            </select>
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="card">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading leaderboard...</p>
            </div>
          ) : leaderboard.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">No quiz attempts found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4">Rank</th>
                    <th className="text-left py-3 px-4">Name</th>
                    <th className="text-left py-3 px-4">Total Score</th>
                    <th className="text-left py-3 px-4">Average Score</th>
                    <th className="text-left py-3 px-4">Attempts</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((user) => (
                    <tr
                      key={user.userId}
                      className={`border-b border-gray-100 hover:bg-blue-50 ${
                        user.rank <= 3 ? 'bg-yellow-50' : ''
                      }`}
                    >
                      <td className="py-4 px-4 font-bold">
                        {user.rank <= 3 ? (
                          <span className="text-2xl">
                            {user.rank === 1 ? '🥇' : user.rank === 2 ? '🥈' : '🥉'}
                          </span>
                        ) : (
                          user.rank
                        )}
                      </td>
                      <td className="py-4 px-4">{user.name}</td>
                      <td className="py-4 px-4 font-semibold text-blue-600">{user.totalScore}</td>
                      <td className="py-4 px-4">{user.averageScore}%</td>
                      <td className="py-4 px-4">{user.totalAttempts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
