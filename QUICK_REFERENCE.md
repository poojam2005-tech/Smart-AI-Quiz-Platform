# 🚀 Quick Reference Guide

## File Structure Overview

```
backend/
├── server.js (main entry)
├── package.json
├── .env.example (config template)
├── models/
│   ├── User.js (user schema)
│   ├── Question.js (questions schema)
│   ├── Document.js (documents schema)
│   └── QuizAttempt.js (attempts schema)
├── routes/
│   ├── auth.js (authentication)
│   ├── question.js (question CRUD)
│   ├── quiz.js (quiz logic)
│   ├── upload.js (file upload & AI)
│   └── analytics.js (statistics)
├── middleware/
│   └── authMiddleware.js (JWT & roles)
├── utils/
│   ├── fileParser.js (PDF/DOCX/TXT parsing)
│   └── questionGenerator.js (AI MCQ generation)
└── uploads/ (uploaded files)

frontend/
├── src/
│   ├── main.jsx (entry point)
│   ├── App.jsx (routing)
│   ├── index.css (styles)
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── CategoryQuiz.jsx
│   │   ├── DocumentQuiz.jsx
│   │   ├── Admin.jsx
│   │   ├── Leaderboard.jsx
│   │   └── Analytics.jsx
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Timer.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── CategoryCard.jsx
│   │   ├── QuestionCard.jsx
│   │   ├── UploadBox.jsx
│   │   └── ResultSummary.jsx
│   ├── context/
│   │   └── AuthContext.jsx (auth state)
│   └── utils/
│       └── api.js (axios client)
├── index.html
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## 🔧 Common Tasks

### Start Development

```bash
# Terminal 1 - Backend
cd backend
npm install
npm run dev

# Terminal 2 - Frontend
cd frontend
npm install
npm run dev
```

### Add New Question Category

1. Update `backend/models/Question.js` enum
2. Update category list in `frontend/pages/Dashboard.jsx`
3. Update category icons mapping
4. No database migration needed

### Create New API Route

```javascript
// backend/routes/newfeature.js
import express from 'express';
import { authMiddleware, roleMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/data', authMiddleware, async (req, res) => {
  try {
    // Logic here
    res.json({ data: 'value' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

// backend/server.js (add import and use)
import newFeatureRoutes from './routes/newfeature.js';
app.use('/api/newfeature', newFeatureRoutes);
```

### Create New Page

```jsx
// frontend/src/pages/NewPage.jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const NewPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated]);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold">New Page</h1>
      </div>
    </div>
  );
};

// frontend/src/App.jsx (add route)
<Route path="/newpage" element={<NewPage />} />
```

### Add Environment Variable

1. Add to `.env` file
2. Access in code:
   ```javascript
   // Backend
   process.env.YOUR_VARIABLE
   
   // Frontend (with VITE_ prefix)
   import.meta.env.VITE_YOUR_VARIABLE
   ```

### Connect to MongoDB

```javascript
// Already configured in backend/server.js
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/quiz-platform')
```

### Generate JWT Token

```javascript
// Already done in auth routes
import jwt from 'jsonwebtoken';

const token = jwt.sign(
  { userId: user._id, role: user.role },
  process.env.JWT_SECRET || 'your-secret-key',
  { expiresIn: '7d' }
);
```

---

## 🎨 Tailwind CSS Classes Used

```css
/* Colors */
.bg-blue-600, .text-blue-600
.bg-gray-50, .text-gray-800
.border-gray-300, .border-blue-500

/* Spacing */
.p-4, .py-12, .px-4, .gap-6
.mb-8, .mt-4, .my-12

/* Layout */
.flex, .grid, .container, .mx-auto
.grid-cols-1, .md:grid-cols-2, .lg:grid-cols-4

/* Typography */
.text-4xl, .font-bold, .font-semibold
.text-center, .text-left

/* Components */
.btn-primary, .btn-secondary
.card, .input-field
```

---

## 📚 Key Code Patterns

### API Call with Error Handling

```javascript
try {
  const response = await API.get('/endpoint');
  setData(response.data);
} catch (error) {
  console.error('Error:', error);
  alert(error.response?.data?.message || 'Error occurred');
} finally {
  setLoading(false);
}
```

### Protected Route Check

```javascript
useEffect(() => {
  if (!isAuthenticated) {
    navigate('/login');
  }
}, [isAuthenticated, navigate]);
```

### Form Handling

```javascript
const [formData, setFormData] = useState({ field: '' });

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData({ ...formData, [name]: value });
};

const handleSubmit = async (e) => {
  e.preventDefault();
  // Submit logic
};
```

### Database Query

```javascript
// Find with filter
const items = await Model.find({ field: value });

// Find with limit and sort
const items = await Model.find({}).limit(10).sort({ _id: -1 });

// Update
const updated = await Model.findByIdAndUpdate(id, { field: value }, { new: true });

// Delete
await Model.findByIdAndDelete(id);
```

---

## 🔐 Security Checklist

- ✅ Never commit `.env` file
- ✅ Use environment variables for secrets
- ✅ Validate all user inputs
- ✅ Hash passwords before storing
- ✅ Use HTTPS in production
- ✅ Check role before sensitive operations
- ✅ Validate file uploads
- ✅ Set CORS properly
- ✅ Use parameterized queries (Mongoose does this)
- ✅ Keep dependencies updated

---

## 🐛 Common Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| `ECONNREFUSED` | MongoDB not running | Start mongod or use Atlas |
| `401 Unauthorized` | Invalid JWT | Check token in localStorage |
| `403 Forbidden` | Wrong user role | Check user.role in DB |
| `CORS Error` | Domain mismatch | Update FRONTEND_URL in .env |
| `File size exceeds` | Upload > 10MB | Upload smaller file |
| `Cannot find module` | Missing import | Check file path and spelling |
| `OpenAI 401` | Invalid API key | Check OPENAI_API_KEY in .env |
| `Port already in use` | Port occupied | Kill process or change PORT |

---

## 📝 Code Comments Style

```javascript
// Simple comment for single line

/**
 * Function description
 * @param {string} param1 - Parameter description
 * @returns {Promise<Object>} Return value description
 */
const functionName = async (param1) => {
  // Implementation
};

// TODO: Feature to implement
// FIXME: Bug to fix
// HACK: Temporary solution - refactor later
```

---

## 🧪 Testing Endpoints

Use Postman or curl:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"User","email":"user@test.com","password":"pass123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"pass123"}'

# Get current user
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get questions by category
curl http://localhost:5000/api/questions/category/General%20Knowledge

# Get leaderboard
curl http://localhost:5000/api/quiz/leaderboard
```

---

## 📊 Database Commands

```javascript
// MongoDB shell commands
db.users.find()
db.users.findOne({ email: "user@test.com" })
db.users.countDocuments()
db.users.updateOne({ _id: ObjectId("...") }, { $set: { role: "admin" } })
db.users.deleteOne({ _id: ObjectId("...") })

// Drop database (for testing)
db.dropDatabase()

// Create index
db.questions.createIndex({ category: 1 })
```

---

## 🚀 Deployment Checklist

- [ ] Set NODE_ENV=production
- [ ] Update FRONTEND_URL to production domain
- [ ] Generate strong JWT_SECRET
- [ ] Set up MongoDB Atlas
- [ ] Get OpenAI API key
- [ ] Build frontend: `npm run build`
- [ ] Test in production mode locally
- [ ] Deploy to hosting platform
- [ ] Configure domain/DNS
- [ ] Set up SSL certificate
- [ ] Test all features
- [ ] Monitor logs

---

## 📚 Resources

- **Mongoose Docs**: https://mongoosejs.com/
- **Express Docs**: https://expressjs.com/
- **React Docs**: https://react.dev/
- **Tailwind Docs**: https://tailwindcss.com/
- **OpenAI API**: https://platform.openai.com/docs/
- **Vite Docs**: https://vitejs.dev/

---

## 💡 Pro Tips

1. Use `nodemon` for auto-restart during development
2. Install `MongoDB Compass` for visual database management
3. Use `Postman` or `Insomnia` for API testing
4. Check network tab in DevTools for API debugging
5. Use `console.log` wisely, remove in production
6. Test with different screen sizes (DevTools)
7. Use `.env.example` as template for new developers
8. Comment complex logic for future maintainers
9. Keep functions small and focused
10. Reuse components to avoid duplication

---

*Quick Reference v1.0 - Keep this handy during development!*
