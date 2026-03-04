import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import API from '../utils/api';

export const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    fetchAnalytics();
  }, [isAuthenticated, navigate]);

  const fetchAnalytics = async () => {
    try {
      const response = await API.get('/analytics/user');
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-2xl">Loading analytics...</p>
      </div>
    );
  }

  const overallStats = analytics?.overallStats || {};
  const categoryPerformance = analytics?.categoryPerformance || [];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">📊 Your Analytics</h1>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="card">
            <p className="text-gray-600 text-sm">Total Attempts</p>
            <p className="text-4xl font-bold text-blue-600">{overallStats.totalAttempts || 0}</p>
          </div>
          <div className="card">
            <p className="text-gray-600 text-sm">Average Score</p>
            <p className="text-4xl font-bold text-green-600">{overallStats.averageScore || 0}%</p>
          </div>
          <div className="card">
            <p className="text-gray-600 text-sm">Highest Score</p>
            <p className="text-4xl font-bold text-purple-600">{overallStats.highestScore || 0}</p>
          </div>
        </div>

        {/* Category Performance Chart */}
        {categoryPerformance.length > 0 && (
          <div className="card mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Category Performance</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="_id" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="averageScore" fill="#2563EB" name="Average Score %" />
                <Bar dataKey="attempts" fill="#10B981" name="Attempts" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Performance Table */}
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Detailed Performance</h2>
          {categoryPerformance.length === 0 ? (
            <p className="text-gray-600 text-center py-8">No quiz attempts yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4">Category</th>
                    <th className="text-left py-3 px-4">Attempts</th>
                    <th className="text-left py-3 px-4">Average Score</th>
                    <th className="text-left py-3 px-4">Highest Score</th>
                  </tr>
                </thead>
                <tbody>
                  {categoryPerformance.map((perf, idx) => (
                    <tr key={idx} className="border-b border-gray-100 hover:bg-blue-50">
                      <td className="py-4 px-4">{perf._id}</td>
                      <td className="py-4 px-4 font-semibold">{perf.attempts}</td>
                      <td className="py-4 px-4 text-blue-600">{Math.round(perf.averageScore)}%</td>
                      <td className="py-4 px-4 text-green-600">{perf.highestScore}</td>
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
