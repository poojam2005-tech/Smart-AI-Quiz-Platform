import express from 'express';
import Question from '../models/Question.js';
import QuizAttempt from '../models/QuizAttempt.js';
import User from '../models/User.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// Start quiz for a category
router.get('/start/:category', authMiddleware, async (req, res) => {
  try {
    const { category } = req.params;
    const { limit = 7 } = req.query;

    const questions = await Question.find({ category })
      .limit(parseInt(limit))
      .sort({ _id: -1 });

    if (questions.length === 0) {
      return res.status(404).json({ message: 'No questions found for this category' });
    }

    // Shuffle questions using Fisher-Yates algorithm (efficient & unbiased)
    const shuffled = [...questions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    res.json({
      category,
      totalQuestions: shuffled.length,
      questions: shuffled.map(q => ({
        _id: q._id,
        questionText: q.questionText,
        options: q.options,
        difficulty: q.difficulty
      }))
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Submit quiz
router.post('/submit', authMiddleware, async (req, res) => {
  try {
    const { category, source, documentId, answers, timeTaken } = req.body;

    if (!answers || !category || timeTaken === undefined) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Calculate score - batch fetch all questions to avoid N+1 queries
    let score = 0;
    const questionsData = [];
    
    // Extract all question IDs
    const questionIds = answers.map(a => a.questionId);
    const questionsMap = new Map();
    
    // Fetch ALL questions in ONE query instead of iterating
    const fetchedQuestions = await Question.find({ _id: { $in: questionIds } });
    fetchedQuestions.forEach(q => questionsMap.set(q._id.toString(), q));

    // Process answers with pre-fetched questions
    for (const answer of answers) {
      const question = questionsMap.get(answer.questionId.toString());
      if (question) {
        const isCorrect = question.correctAnswer === answer.selectedAnswer;
        if (isCorrect) score++;

        questionsData.push({
          questionId: question._id,
          selectedAnswer: answer.selectedAnswer,
          isCorrect
        });
      }
    }

    // Create quiz attempt record
    const attempt = new QuizAttempt({
      userId: req.userId,
      category,
      source: source || 'category',
      documentId: documentId || null,
      questions: questionsData,
      score,
      totalQuestions: answers.length,
      timeTaken
    });

    await attempt.save();

    res.status(201).json({
      message: 'Quiz submitted successfully',
      score,
      totalQuestions: answers.length,
      percentage: Math.round((score / answers.length) * 100),
      attempt
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get leaderboard
router.get('/leaderboard', async (req, res) => {
  try {
    const { category, source } = req.query;

    let filter = {};
    if (category) filter.category = category;
    if (source) filter.source = source;

    const attempts = await QuizAttempt.aggregate([
      { $match: filter },
      {
        $group: {
          _id: '$userId',
          totalScore: { $sum: '$score' },
          totalAttempts: { $sum: 1 },
          averageScore: { $avg: '$score' },
          latestAttempt: { $max: '$attemptedAt' }
        }
      },
      { $sort: { totalScore: -1 } },
      { $limit: 50 },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'userInfo'
        }
      }
    ]);

    const leaderboard = attempts.map((attempt, index) => ({
      rank: index + 1,
      userId: attempt._id,
      name: attempt.userInfo[0]?.name || 'Unknown',
      totalScore: attempt.totalScore,
      averageScore: Math.round(attempt.averageScore),
      totalAttempts: attempt.totalAttempts,
      latestAttempt: attempt.latestAttempt
    }));

    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user quiz history
router.get('/history', authMiddleware, async (req, res) => {
  try {
    const attempts = await QuizAttempt.find({ userId: req.userId })
      .sort({ attemptedAt: -1 })
      .limit(20);

    res.json(attempts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
