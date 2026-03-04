# 🚀 Setup & Deployment Guide

## Prerequisites

- Node.js 16+ and npm
- MongoDB (local or MongoDB Atlas)
- OpenAI API key
- Git

---

## 🔧 Local Development Setup

### Step 1: Backend Setup

```bash
cd backend
npm install
```

Create `.env` file in backend directory:

```env
MONGODB_URI=mongodb://localhost:27017/quiz-platform
JWT_SECRET=your-super-secret-key-here-change-this-in-production
OPENAI_API_KEY=sk-your-openai-api-key-here
PORT=5000
FRONTEND_URL=http://localhost:5173
```

Start MongoDB locally (if using local instance):
```bash
# Windows (if installed)
mongod

# Or use MongoDB Atlas connection string
```

Start backend server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Step 2: Frontend Setup

```bash
cd ../frontend
npm install
npm run dev
```

Frontend will run on `http://localhost:5173`

### Step 3: Access Application

- **Home**: http://localhost:5173
- **API Health**: http://localhost:5000/api/health

---

## 📋 First Time Setup Checklist

### 1. Create Test Admin User

```bash
# Use the register endpoint to create first user
POST http://localhost:5000/api/auth/register
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "admin123"
}
```

Then manually update the user role in MongoDB:
```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

### 2. Add Sample Questions

Go to Admin Panel and manually add questions OR use API:
```bash
POST http://localhost:5000/api/questions/add
Authorization: Bearer YOUR_ADMIN_TOKEN
{
  "questionText": "What is the capital of India?",
  "options": ["Delhi", "Mumbai", "Bangalore", "Kolkata"],
  "correctAnswer": 0,
  "category": "General Knowledge",
  "difficulty": "easy"
}
```

### 3. Test Document Upload

1. Create a simple text file with quiz content
2. Upload via Dashboard
3. AI will generate questions (ensure OpenAI key is valid)

---

## 🔑 Getting API Keys

### OpenAI API Key

1. Go to https://platform.openai.com/account/api-keys
2. Click "Create new secret key"
3. Copy and paste into `.env` file as `OPENAI_API_KEY`

### MongoDB Connection

**Local MongoDB:**
```
MONGODB_URI=mongodb://localhost:27017/quiz-platform
```

**MongoDB Atlas (Cloud):**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Replace username and password
5. Example: `mongodb+srv://user:pass@cluster.mongodb.net/quiz-platform`

---

## 🐳 Docker Setup (Optional)

Create `docker-compose.yml` in root directory:

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:latest
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_ROOT_USERNAME: root
      MONGO_INITDB_ROOT_PASSWORD: password
    volumes:
      - mongodb_data:/data/db

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      MONGODB_URI: mongodb://root:password@mongodb:27017/quiz-platform
      JWT_SECRET: your-secret-key
      OPENAI_API_KEY: your-openai-key
    depends_on:
      - mongodb

  frontend:
    build: ./frontend
    ports:
      - "5173:5173"

volumes:
  mongodb_data:
```

Run with:
```bash
docker-compose up
```

---

## 🌐 Production Deployment

### Backend Deployment (Heroku Example)

```bash
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret_key
heroku config:set OPENAI_API_KEY=your_openai_key
heroku config:set FRONTEND_URL=your_frontend_url

# Deploy
git push heroku main
```

### Frontend Deployment (Vercel Example)

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
cd frontend
vercel

# Set environment variables in Vercel dashboard
VITE_API_URL=your_backend_url
```

### Nginx Configuration (for VPS)

```nginx
upstream backend {
    server localhost:5000;
}

upstream frontend {
    server localhost:5173;
}

server {
    listen 80;
    server_name yourdomain.com;

    location /api/ {
        proxy_pass http://backend/api/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location / {
        proxy_pass http://frontend;
    }
}
```

---

## 📊 Environment Setup Matrix

| Component | Dev | Staging | Production |
|-----------|-----|---------|------------|
| Node Env | development | staging | production |
| MongoDB | Local | Atlas | Atlas |
| JWT Secret | simple | complex | very-complex |
| CORS | localhost:5173 | staging-url | domain.com |
| File Upload | 10MB | 10MB | 100MB |
| API Rate Limit | None | 100req/min | 1000req/min |

---

## 🧪 Testing Workflows

### Test User Registration & Login
```
1. Go to http://localhost:5173/register
2. Fill registration form
3. User created and auto-logged in
4. Redirected to dashboard
```

### Test Category Quiz
```
1. From dashboard, click any category
2. Quiz starts with timer
3. Answer questions
4. Submit quiz
5. View results
```

### Test Document Upload
```
1. Upload PDF/DOCX/TXT
2. Wait for AI processing
3. Questions generated
4. Take document quiz
5. View results
```

### Test Admin Features
```
1. Login as admin user
2. Navigate to /admin
3. View overview analytics
4. Add new question
5. Verify in questions list
```

---

## 🔧 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
Solution: Start mongod service or use MongoDB Atlas
```

### OpenAI API Key Invalid
```
Error: 401 Unauthorized from OpenAI
Solution: Check API key in .env, ensure billing enabled
```

### CORS Error
```
Error: Access to XMLHttpRequest blocked by CORS
Solution: Check FRONTEND_URL in backend .env
```

### Port Already in Use
```
Error: EADDRINUSE: address already in use :::5000
Solution: Change PORT in .env or kill process on port
```

### File Upload Failed
```
Error: File size exceeds limit
Solution: Upload file smaller than 10MB
```

---

## 📈 Performance Tuning

### Backend Optimization
```javascript
// Enable compression
app.use(compression());

// Add caching headers
app.use((req, res, next) => {
  res.set('Cache-Control', 'public, max-age=3600');
  next();
});
```

### Database Optimization
```javascript
// Add indexes
questionSchema.index({ category: 1, source: 1 });
quizAttemptSchema.index({ userId: 1, attemptedAt: -1 });
```

### Frontend Optimization
```bash
# Build with optimizations
npm run build

# Analyze bundle
npm install -D vite-plugin-visualizer
```

---

## 🔐 Security Checklist

- [ ] Change default JWT_SECRET
- [ ] Enable HTTPS in production
- [ ] Set secure CORS headers
- [ ] Validate all file uploads
- [ ] Sanitize user inputs
- [ ] Use environment variables for secrets
- [ ] Enable rate limiting
- [ ] Set up CSRF protection
- [ ] Implement logging & monitoring
- [ ] Regular security audits

---

## 📚 Useful Commands

```bash
# Backend
npm run dev          # Start dev server
npm run build       # Build for production
npm test            # Run tests
npm start           # Start production server

# Frontend
npm run dev         # Start dev server
npm run build       # Build for production
npm run preview     # Preview production build
npm run lint        # Lint code

# Database
db.users.find()     # List all users
db.questions.find() # List all questions
db.dropDatabase()   # Reset database
```

---

## 🎯 Next Steps

1. **Customize Branding**: Update colors, logos, company name
2. **Add More Features**: Payment integration, certificates, etc.
3. **Setup Monitoring**: Error tracking, performance monitoring
4. **Configure Email**: Send notifications and password reset
5. **Setup CI/CD**: Automated testing and deployment
6. **Implement Analytics**: Track user behavior and engagement

---

**For issues or questions, refer to the main README.md**
