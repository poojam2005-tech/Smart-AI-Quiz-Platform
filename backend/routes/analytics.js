import express from 'express';
import QuizAttempt from '../models/QuizAttempt.js';
import Question from '../models/Question.js';
import User from '../models/User.js';
import { authMiddleware, roleMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get analytics overview (admin only)
router.get('/overview', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalQuestions = await Question.countDocuments();
    const totalAttempts = await QuizAttempt.countDocuments();

    const attempts = await QuizAttempt.find({});
    const totalScore = attempts.reduce((sum, a) => sum + a.score, 0);
    const averageScore = attempts.length > 0 ? Math.round(totalScore / attempts.length) : 0;

    // Category-wise attempts
    const categoryAttempts = await QuizAttempt.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          avgScore: { $avg: '$score' }
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.json({
      totalUsers,
      totalQuestions,
      totalAttempts,
      averageScore,
      categoryAttempts
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get category-wise analytics (admin only)
router.get('/category', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  try {
    const categoryData = await QuizAttempt.aggregate([
      {
        $group: {
          _id: '$category',
          attempts: { $sum: 1 },
          averageScore: { $avg: '$score' },
          highestScore: { $max: '$score' },
          lowestScore: { $min: '$score' }
        }
      },
      { $sort: { attempts: -1 } }
    ]);

    res.json(categoryData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user analytics (personal)
router.get('/user', authMiddleware, async (req, res) => {
  try {
    const userAttempts = await QuizAttempt.find({ userId: req.userId });

    const categoryPerformance = await QuizAttempt.aggregate([
      { $match: { userId: req.userId } },
      {
        $group: {
          _id: '$category',
          attempts: { $sum: 1 },
          averageScore: { $avg: '$score' },
          highestScore: { $max: '$score' }
        }
      }
    ]);

    const overallStats = {
      totalAttempts: userAttempts.length,
      averageScore: Math.round(
        userAttempts.reduce((sum, a) => sum + a.score, 0) / userAttempts.length || 0
      ),
      highestScore: Math.max(...userAttempts.map(a => a.score), 0)
    };

    res.json({
      overallStats,
      categoryPerformance
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
