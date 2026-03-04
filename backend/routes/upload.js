import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import Document from '../models/Document.js';
import Question from '../models/Question.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { parseFile, cleanText, chunkText } from '../utils/fileParser.js';
import { generateQuestionsFromChunks } from '../utils/questionGenerator.js';

const router = express.Router();

// Configure multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, DOC, DOCX, and TXT are allowed'));
    }
  },
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Upload document
router.post('/upload', authMiddleware, upload.single('document'), async (req, res) => {
  try {
    console.log('📤 Upload request received');
    console.log('File info:', req.file ? { name: req.file.originalname, size: req.file.size, mime: req.file.mimetype } : 'No file');
    console.log('User ID:', req.userId);

    if (!req.file) {
      console.log('❌ No file in request');
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const fileType = req.file.mimetype.includes('pdf') ? 'pdf' : 
                     req.file.mimetype.includes('word') ? 'docx' : 'txt';

    console.log('📋 File type detected:', fileType);

    // Parse file
    const extractedText = await parseFile(req.file.path, fileType);
    console.log('✅ File parsed, text length:', extractedText.length);
    
    const cleanedText = cleanText(extractedText);
    console.log('✅ Text cleaned, length:', cleanedText.length);

    // Create document record
    const document = new Document({
      fileName: req.file.originalname,
      fileType,
      uploadedBy: req.userId,
      filePath: req.file.path,
      extractedText: cleanedText
    });

    await document.save();
    console.log('✅ Document saved to DB:', document._id);

    // Generate questions from chunks
    const chunks = chunkText(cleanedText, 2000);
    console.log('📚 Text chunked into', chunks.length, 'chunks');
    
    const generatedQuestions = await generateQuestionsFromChunks(chunks);
    console.log('🤖 Questions generated:', generatedQuestions.length);

    // Batch insert all questions at once (more efficient than one-by-one saves)
    const questionsToInsert = generatedQuestions.map(q => ({
      questionText: q.questionText,
      options: q.options,
      correctAnswer: q.correctAnswer,
      category: 'General Knowledge', // Default category for document questions
      difficulty: q.difficulty || 'medium',
      source: 'document',
      documentId: document._id
    }));

    const savedQuestions = await Question.insertMany(questionsToInsert);
    console.log('✅ Questions saved to DB:', savedQuestions.length);

    document.totalGeneratedQuestions = savedQuestions.length;
    await document.save();

    console.log('✅ Upload completed successfully');
    res.status(201).json({
      message: 'Document uploaded and questions generated successfully',
      document: {
        _id: document._id,
        fileName: document.fileName,
        totalGeneratedQuestions: document.totalGeneratedQuestions
      },
      questionsCount: savedQuestions.length
    });
  } catch (error) {
    console.error('❌ Upload error:', error.message);
    console.error(error.stack);
    
    // Clean up uploaded file on error
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error('Error deleting file:', err);
      });
    }
    res.status(500).json({ message: error.message });
  }
});

// Get questions from document
router.get('/quiz/:documentId', authMiddleware, async (req, res) => {
  try {
    const { documentId } = req.params;
    const { limit = 10 } = req.query;

    const questions = await Question.find({
      documentId,
      source: 'document'
    }).limit(parseInt(limit));

    if (questions.length === 0) {
      return res.status(404).json({ message: 'No questions found for this document' });
    }

    res.json({
      documentId,
      totalQuestions: questions.length,
      questions: questions.map(q => ({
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

// Get user documents
router.get('/my-documents', authMiddleware, async (req, res) => {
  try {
    const documents = await Document.find({ uploadedBy: req.userId })
      .sort({ uploadDate: -1 });

    res.json(documents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
