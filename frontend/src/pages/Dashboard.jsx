import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CategoryCard } from '../components/CategoryCard';
import { UploadBox } from '../components/UploadBox';
import API from '../utils/api';

const categoryIcons = {
  'General Knowledge': '🌍',
  'Science': '🔬',
  'Mathematics': '📐',
  'Social Studies': '📚',
  'Computer Science': '💻',
  'Current Affairs': '📰',
  'Logical Reasoning': '🧩'
};

export const Dashboard = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploadLoading, setUploadLoading] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    fetchCategories();
  }, [isAuthenticated, navigate]);

  const fetchCategories = async () => {
    try {
      const response = await API.get('/questions/categories/list/all');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryClick = (categoryName) => {
    navigate(`/quiz/${categoryName}`);
  };

  const handleFileUpload = async (file) => {
    setUploadLoading(true);
    const formData = new FormData();
    formData.append('document', file);

    try {
      console.log('Uploading file:', file.name, file.type, file.size);
      const response = await API.post('/document/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        }
      });
      console.log('Upload response:', response.data);
      
      if (response.data && response.data.document) {
        alert(`✅ Document uploaded! ${response.data.questionsCount} questions generated.`);
        navigate(`/quiz-document/${response.data.document._id}`);
      } else {
        alert('Upload successful but no questions were generated. Try another document.');
      }
    } catch (error) {
      console.error('Upload error:', error);
      const errorMsg = error.response?.data?.message || error.message || 'Unknown error occurred';
      alert(`❌ Error uploading document: ${errorMsg}`);
    } finally {
      setUploadLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl font-bold text-blue-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Welcome to QuizAI! 🧠</h1>
          <p className="text-gray-600">Choose a category to test your knowledge or upload a document to generate custom questions.</p>
        </div>

        {/* Document Upload Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">📄 Create Quiz from Document</h2>
          <UploadBox onFileSelect={handleFileUpload} isLoading={uploadLoading} />
        </div>

        {/* Categories Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">📚 Choose a Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <CategoryCard
                key={category.name}
                name={category.name}
                questionCount={category.questionCount}
                icon={categoryIcons[category.name]}
                onClick={() => handleCategoryClick(category.name)}
              />
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="card">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-2">Fast & Easy</h3>
            <p className="text-gray-600">Start quizzes instantly and track your progress in real-time.</p>
          </div>
          <div className="card">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold mb-2">AI Powered</h3>
            <p className="text-gray-600">Generate unlimited questions from any document using AI.</p>
          </div>
          <div className="card">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-2">Analytics</h3>
            <p className="text-gray-600">View detailed analytics and compete on leaderboards.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
