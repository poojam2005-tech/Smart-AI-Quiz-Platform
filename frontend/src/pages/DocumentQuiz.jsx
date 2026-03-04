import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { QuestionCard } from '../components/QuestionCard';
import { ProgressBar } from '../components/ProgressBar';
import { Timer } from '../components/Timer';
import { ResultSummary } from '../components/ResultSummary';
import API from '../utils/api';

export const DocumentQuiz = () => {
  const { documentId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    fetchQuestions();
  }, [isAuthenticated, navigate, documentId]);

  useEffect(() => {
    let timer;
    if (quizStarted && !quizFinished) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            submitQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [quizStarted, quizFinished]);

  const fetchQuestions = async () => {
    try {
      const response = await API.get(`/document/quiz/${documentId}`);
      setQuestions(response.data.questions);
      setTimeLeft(response.data.questions.length * 2 * 60);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching questions:', error);
      alert('Error loading quiz');
      navigate('/dashboard');
    }
  };

  const handleAnswerSelect = (answerIndex) => {
    setAnswers({
      ...answers,
      [currentQuestion]: answerIndex
    });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const submitQuiz = async () => {
    const quizAnswers = questions.map((q, index) => ({
      questionId: q._id,
      selectedAnswer: answers[index] ?? -1
    }));

    try {
      const response = await API.post('/quiz/submit', {
        category: 'Document Quiz',
        source: 'document',
        documentId,
        answers: quizAnswers,
        timeTaken: timeLeft > 0 ? (questions.length * 2 * 60 - timeLeft) : (questions.length * 2 * 60)
      });

      setResult(response.data);
      setQuizFinished(true);
    } catch (error) {
      alert('Error submitting quiz: ' + (error.response?.data?.message || error.message));
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-2xl">Loading questions...</div>;
  }

  if (quizFinished && result) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <ResultSummary
          score={result.score}
          totalQuestions={result.totalQuestions}
          timeTaken={result.attempt.timeTaken}
          category="Document Quiz"
        />
      </div>
    );
  }

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="card max-w-2xl mx-auto">
            <h1 className="text-4xl font-bold text-blue-600 mb-4">📄 Document Quiz</h1>
            <div className="space-y-4 mb-8">
              <p className="text-lg text-gray-700">
                📚 <strong>Questions:</strong> {questions.length}
              </p>
              <p className="text-lg text-gray-700">
                ⏱️ <strong>Time Limit:</strong> {Math.ceil(questions.length * 2)} minutes
              </p>
              <p className="text-lg text-gray-700">
                📝 <strong>Total Score:</strong> {questions.length} points
              </p>
            </div>

            <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-8 rounded">
              <p className="text-gray-800">
                AI-generated questions from your document. Answer carefully to test your knowledge! 🤖
              </p>
            </div>

            <button
              onClick={() => setQuizStarted(true)}
              className="btn-primary w-full font-bold text-lg py-3"
            >
              Start Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Document Quiz</h2>
          <Timer seconds={timeLeft} isActive={true} />
        </div>

        <div className="mb-8">
          <ProgressBar current={currentQuestion + 1} total={questions.length} />
        </div>

        <div className="mb-8">
          <QuestionCard
            question={questions[currentQuestion]}
            selectedAnswer={answers[currentQuestion]}
            onAnswerSelect={handleAnswerSelect}
            showResults={false}
          />
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="btn-secondary disabled:opacity-50"
          >
            Previous
          </button>

          {currentQuestion === questions.length - 1 ? (
            <button onClick={submitQuiz} className="btn-primary">
              Submit Quiz
            </button>
          ) : (
            <button onClick={handleNext} className="btn-primary">
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
