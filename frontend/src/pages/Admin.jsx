import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import API from '../utils/api';

export const Admin = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [overview, setOverview] = useState(null);
  const [categoryAnalytics, setCategoryAnalytics] = useState([]);
  const [formData, setFormData] = useState({
    questionText: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    category: 'General Knowledge',
    difficulty: 'medium'
  });
  const [loading, setLoading] = useState(true);
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      navigate('/dashboard');
      return;
    }

    fetchAnalytics();
  }, [isAuthenticated, user, navigate]);

  const fetchAnalytics = async () => {
    try {
      const [overviewRes, categoryRes] = await Promise.all([
        API.get('/analytics/overview'),
        API.get('/analytics/category')
      ]);

      setOverview(overviewRes.data);
      setCategoryAnalytics(categoryRes.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('option-')) {
      const index = parseInt(name.split('-')[1]);
      const newOptions = [...formData.options];
      newOptions[index] = value;
      setFormData({ ...formData, options: newOptions });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleAddQuestion = async (e) => {
    e.preventDefault();

    if (formData.options.some(opt => !opt)) {
      alert('All options must be filled');
      return;
    }

    try {
      await API.post('/questions/add', formData);
      alert('Question added successfully');
      setFormData({
        questionText: '',
        options: ['', '', '', ''],
        correctAnswer: 0,
        category: 'General Knowledge',
        difficulty: 'medium'
      });
      fetchAnalytics();
    } catch (error) {
      alert('Error adding question: ' + (error.response?.data?.message || error.message));
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-2xl">Loading admin panel...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">⚙️ Admin Panel</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b-2 border-gray-200">
          {['overview', 'add-question'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 font-semibold ${
                activeTab === tab
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600'
              }`}
            >
              {tab === 'overview' ? '📊 Overview' : '➕ Add Question'}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && overview && (
          <div>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              <div className="card">
                <p className="text-gray-600 text-sm">Total Users</p>
                <p className="text-4xl font-bold text-blue-600">{overview.totalUsers}</p>
              </div>
              <div className="card">
                <p className="text-gray-600 text-sm">Total Questions</p>
                <p className="text-4xl font-bold text-green-600">{overview.totalQuestions}</p>
              </div>
              <div className="card">
                <p className="text-gray-600 text-sm">Total Attempts</p>
                <p className="text-4xl font-bold text-purple-600">{overview.totalAttempts}</p>
              </div>
              <div className="card">
                <p className="text-gray-600 text-sm">Average Score</p>
                <p className="text-4xl font-bold text-orange-600">{overview.averageScore}%</p>
              </div>
            </div>

            {/* Category Chart */}
            {categoryAnalytics.length > 0 && (
              <div className="card mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Category-wise Performance</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={categoryAnalytics}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="_id" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="attempts" fill="#2563EB" name="Attempts" />
                    <Bar dataKey="averageScore" fill="#10B981" name="Avg Score" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Category Table */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Category Statistics</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-3 px-4">Category</th>
                      <th className="text-left py-3 px-4">Attempts</th>
                      <th className="text-left py-3 px-4">Avg Score</th>
                      <th className="text-left py-3 px-4">Highest</th>
                      <th className="text-left py-3 px-4">Lowest</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categoryAnalytics.map((cat, idx) => (
                      <tr key={idx} className="border-b border-gray-100 hover:bg-blue-50">
                        <td className="py-4 px-4 font-semibold">{cat._id}</td>
                        <td className="py-4 px-4">{cat.attempts}</td>
                        <td className="py-4 px-4 text-blue-600">{Math.round(cat.averageScore)}%</td>
                        <td className="py-4 px-4 text-green-600">{cat.highestScore}</td>
                        <td className="py-4 px-4 text-red-600">{cat.lowestScore}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Add Question Tab */}
        {activeTab === 'add-question' && (
          <div className="card max-w-2xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Question</h2>

            <form onSubmit={handleAddQuestion} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Question</label>
                <textarea
                  name="questionText"
                  value={formData.questionText}
                  onChange={handleFormChange}
                  required
                  className="input-field h-24"
                  placeholder="Enter question here..."
                ></textarea>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleFormChange}
                  className="input-field"
                >
                  {[
                    'General Knowledge',
                    'Science',
                    'Mathematics',
                    'Social Studies',
                    'Computer Science',
                    'Current Affairs',
                    'Logical Reasoning'
                  ].map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Difficulty</label>
                <select
                  name="difficulty"
                  value={formData.difficulty}
                  onChange={handleFormChange}
                  className="input-field"
                >
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-4">Options</label>
                <div className="space-y-3">
                  {formData.options.map((option, idx) => (
                    <div key={idx} className="flex gap-3 items-center">
                      <input
                        type="radio"
                        name="correctAnswer"
                        value={idx}
                        checked={formData.correctAnswer === idx}
                        onChange={(e) => setFormData({ ...formData, correctAnswer: parseInt(e.target.value) })}
                      />
                      <input
                        type="text"
                        name={`option-${idx}`}
                        value={option}
                        onChange={handleFormChange}
                        required
                        className="input-field"
                        placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <button type="submit" className="btn-primary w-full font-bold">
                Add Question
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
