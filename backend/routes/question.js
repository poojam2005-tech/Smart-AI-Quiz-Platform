import express from 'express';
import Question from '../models/Question.js';
import { authMiddleware, roleMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get questions by category
router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const { limit = 7 } = req.query;

    const questions = await Question.find({ category })
      .limit(parseInt(limit))
      .sort({ _id: -1 });

    if (questions.length === 0) {
      return res.status(404).json({ message: 'No questions found for this category' });
    }

    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all categories
router.get('/categories/list/all', async (req, res) => {
  try {
    const categories = [
      'General Knowledge',
      'Science',
      'Mathematics',
      'Social Studies',
      'Computer Science',
      'Current Affairs',
      'Logical Reasoning'
    ];

    const categoryData = await Promise.all(
      categories.map(async (cat) => {
        const count = await Question.countDocuments({ category: cat });
        return { name: cat, questionCount: count };
      })
    );

    res.json(categoryData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add question (admin only)
router.post('/add', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  try {
    const { questionText, options, correctAnswer, category, difficulty } = req.body;

    if (!questionText || !options || correctAnswer === undefined || !category) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const question = new Question({
      questionText,
      options,
      correctAnswer,
      category,
      difficulty: difficulty || 'medium',
      source: 'system'
    });

    await question.save();
    res.status(201).json({ message: 'Question added successfully', question });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update question (admin only)
router.put('/:id', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  try {
    const { id } = req.params;
    const { questionText, options, correctAnswer, category, difficulty } = req.body;

    const question = await Question.findByIdAndUpdate(
      id,
      { questionText, options, correctAnswer, category, difficulty },
      { new: true, runValidators: true }
    );

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    res.json({ message: 'Question updated successfully', question });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete question (admin only)
router.delete('/:id', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  try {
    const { id } = req.params;
    const question = await Question.findByIdAndDelete(id);

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    res.json({ message: 'Question deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
