# Quiz Platform Backend

Backend server for the AI-powered Quiz Platform.

## Setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and configure
3. Run development server: `npm run dev`
4. Run production server: `npm start`

## API Routes

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user profile

### Questions
- GET `/api/questions/category/:category` - Get questions by category
- GET `/api/questions/categories/list/all` - Get all categories
- POST `/api/questions/add` - Add new question (admin)
- PUT `/api/questions/:id` - Update question (admin)
- DELETE `/api/questions/:id` - Delete question (admin)

### Quiz
- GET `/api/quiz/start/:category` - Start quiz
- POST `/api/quiz/submit` - Submit quiz answers
- GET `/api/quiz/leaderboard` - Get leaderboard
- GET `/api/quiz/history` - Get user quiz history

### Document Upload
- POST `/api/document/upload` - Upload document
- GET `/api/document/quiz/:documentId` - Get document quiz
- GET `/api/document/my-documents` - Get user documents

### Analytics
- GET `/api/analytics/overview` - Get overview (admin)
- GET `/api/analytics/category` - Get category analytics (admin)
- GET `/api/analytics/user` - Get user analytics

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT secret key
- `OPENAI_API_KEY` - OpenAI API key
- `PORT` - Server port (default 5000)
- `FRONTEND_URL` - Frontend URL for CORS
