# Smart AI-Powered Full Stack Quiz Platform

A comprehensive, production-ready quiz application with AI-powered question generation from documents, role-based access, leaderboards, and analytics.

## 🎯 Features

✅ **Authentication System**
- User registration with email validation
- Secure JWT-based login
- Role-based access (user/admin)
- Token-based authorization

✅ **Theme-Based Quizzes**
- 7 predefined categories (GK, Science, Math, Social Studies, CS, Current Affairs, Logic)
- Timed quizzes (2 minutes per question)
- Real-time progress tracking
- Score calculation and history

✅ **AI Document-Based Quizzes**
- Upload PDF, DOCX, DOC, TXT files (max 10MB)
- Automatic text extraction
- AI-powered MCQ generation using OpenAI
- Unlimited question generation
- Chunked processing for large documents

✅ **Admin Panel**
- Manually add/edit/delete questions
- View comprehensive analytics:
  - Total users, questions, attempts
  - Category-wise performance
  - Average scores
  - Attempt distribution
- Question management interface

✅ **Leaderboard System**
- Global rankings
- Filter by category and source
- User scores and averages
- Display top 50 performers

✅ **Analytics Dashboard**
- Personal performance tracking
- Category-wise statistics
- Visual charts (Recharts)
- Historical data

✅ **Modern UI/UX**
- Blue-white professional theme
- Fully responsive design
- Smooth animations and transitions
- Mobile-optimized
- Accessibility features

## 🏗️ Project Structure

```
Project1/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Question.js
│   │   ├── Document.js
│   │   └── QuizAttempt.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── question.js
│   │   ├── quiz.js
│   │   ├── upload.js
│   │   └── analytics.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── utils/
│   │   ├── fileParser.js
│   │   └── questionGenerator.js
│   ├── uploads/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── CategoryQuiz.jsx
│   │   │   ├── DocumentQuiz.jsx
│   │   │   ├── Admin.jsx
│   │   │   ├── Leaderboard.jsx
│   │   │   └── Analytics.jsx
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Timer.jsx
│   │   │   ├── ProgressBar.jsx
│   │   │   ├── CategoryCard.jsx
│   │   │   ├── QuestionCard.jsx
│   │   │   ├── UploadBox.jsx
│   │   │   └── ResultSummary.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── index.html
│   ├── package.json
│   └── README.md
│
└── README.md (this file)
```

## 🚀 Quick Start

### Backend Setup

```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Configure your environment variables
# MONGODB_URI=your_mongodb_connection
# OPENAI_API_KEY=your_openai_key
# JWT_SECRET=your_secret_key

# Start development server
npm run dev

# Server runs on http://localhost:5000
```

### Frontend Setup

```bash
cd frontend
npm install

# Start development server
npm run dev

# Frontend runs on http://localhost:5173
```

### Access the Application

- **Home Page**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

## 📝 API Routes

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Questions
- `GET /api/questions/category/:category` - Get questions by category
- `GET /api/questions/categories/list/all` - List all categories
- `POST /api/questions/add` - Add question (admin)
- `PUT /api/questions/:id` - Update question (admin)
- `DELETE /api/questions/:id` - Delete question (admin)

### Quiz
- `GET /api/quiz/start/:category` - Start category quiz
- `POST /api/quiz/submit` - Submit quiz answers
- `GET /api/quiz/leaderboard` - Get leaderboard
- `GET /api/quiz/history` - Get user quiz history

### Document Upload
- `POST /api/document/upload` - Upload document for question generation
- `GET /api/document/quiz/:documentId` - Get questions from document
- `GET /api/document/my-documents` - Get user's documents

### Analytics
- `GET /api/analytics/overview` - Overview stats (admin)
- `GET /api/analytics/category` - Category analytics (admin)
- `GET /api/analytics/user` - User personal analytics

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
```
MONGODB_URI=mongodb://localhost:27017/quiz-platform
JWT_SECRET=your-super-secret-key-change-this
OPENAI_API_KEY=sk-your-openai-api-key
PORT=5000
FRONTEND_URL=http://localhost:5173
```

**Frontend** (via vite.config.js)
- Proxy to backend: `/api` → `http://localhost:5000`
- Port: `5173`

## 🗄️ Database Schema

### User
- name, email (unique), password (hashed), role, createdAt

### Question
- questionText, options[], correctAnswer, category, difficulty, source, documentId

### Document
- fileName, fileType, uploadedBy, uploadDate, totalGeneratedQuestions, filePath, extractedText

### QuizAttempt
- userId, category, source, documentId, questions[], score, totalQuestions, timeTaken, attemptedAt

## 🔐 Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT token-based authentication
- ✅ Role-based access control (RBAC)
- ✅ Protected API routes with middleware
- ✅ File upload validation (type & size)
- ✅ CORS configuration
- ✅ Input validation with express-validator
- ✅ Rate limiting ready (can be added)

## 📊 Technology Stack

### Frontend
- React 18.2
- Vite 5.0
- Tailwind CSS 3.3
- React Router 6.16
- Recharts 2.10
- Axios 1.5
- Lucide React Icons

### Backend
- Node.js + Express 4.18
- MongoDB + Mongoose 7.5
- JWT 9.1
- bcryptjs 2.4
- OpenAI API 4.11
- Multer 1.4 (file upload)
- pdf-parse 1.1
- mammoth 1.6

## 🎨 UI/UX Features

- **Color Scheme**: Blue (#2563EB) + White
- **Typography**: Poppins & Inter fonts
- **Responsive**: Mobile-first, tablet, desktop optimized
- **Components**: Reusable, well-structured
- **Accessibility**: WCAG compliant
- **Animations**: Smooth transitions and hover effects

## 📈 Performance Optimizations

- Chunked document processing (2000 chars per chunk)
- Lazy loading of components
- API request batching
- LocalStorage for auth persistence
- Efficient state management with React Context

## 🧪 Testing

To test the application:

1. **Create test account**: Register with test email
2. **Test category quiz**: Select a category and complete quiz
3. **Test document upload**: Upload a PDF/DOCX and generate questions
4. **Test admin features**: Login with admin account
5. **Check leaderboard**: View rankings
6. **View analytics**: Check personal and category performance

## 📚 Sample Quiz Categories

1. **General Knowledge** 🌍
2. **Science** 🔬
3. **Mathematics** 📐
4. **Social Studies** 📚
5. **Computer Science** 💻
6. **Current Affairs** 📰
7. **Logical Reasoning** 🧩

## 🤝 Contributing

This is a complete project template. Feel free to:
- Customize colors and styling
- Add more categories
- Implement additional features
- Deploy to production

## 📄 License

This project is provided as-is for educational and commercial use.

## 🚀 Deployment Checklist

- [ ] Configure MongoDB Atlas
- [ ] Get OpenAI API key
- [ ] Set secure JWT_SECRET
- [ ] Build frontend: `npm run build`
- [ ] Deploy backend to hosting (Heroku, AWS, etc.)
- [ ] Deploy frontend to hosting (Vercel, Netlify, etc.)
- [ ] Configure CORS for production URLs
- [ ] Set up environment variables on hosting
- [ ] Test all features in production
- [ ] Monitor logs and errors

---

**Built with ❤️ - Smart AI-Powered Quiz Platform**
#   m y - f i r s t - p r o j e c t 1 
 
 