# 🎬 Getting Started - First Time Setup

## 📋 What You Have

A complete, production-ready AI-powered quiz platform with:
- ✅ React + Vite frontend
- ✅ Node.js + Express backend
- ✅ MongoDB database integration
- ✅ JWT authentication
- ✅ OpenAI AI integration
- ✅ 9 fully functional pages
- ✅ 7 UI components
- ✅ 22+ API routes
- ✅ Admin dashboard
- ✅ Leaderboard system
- ✅ Analytics tracking

---

## 🚀 5-Minute Startup

### Prerequisites
- Install [Node.js](https://nodejs.org/) (16 or higher)
- Install [MongoDB Community](https://www.mongodb.com/try/download/community) OR use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Get [OpenAI API key](https://platform.openai.com/account/api-keys)

### Step 1: Backend Setup (2 minutes)

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:
```
MONGODB_URI=mongodb://localhost:27017/quiz-platform
JWT_SECRET=your-super-secret-key-here-change-this
OPENAI_API_KEY=sk-your-openai-api-key-here
PORT=5000
FRONTEND_URL=http://localhost:5173
```

Start backend:
```bash
npm run dev
```

✅ Backend running on http://localhost:5000

### Step 2: Frontend Setup (2 minutes)

Open **new terminal**:
```bash
cd frontend
npm install
npm run dev
```

✅ Frontend running on http://localhost:5173

### Step 3: Access Application (1 minute)

Open browser: **http://localhost:5173**

---

## 📝 First Actions

### Create Your First Account

1. Click "Register"
2. Fill in name, email, password
3. Account created automatically

### Create Test Admin Account

```
Name: Admin User
Email: admin@example.com
Password: admin123
```

Then manually update role in MongoDB:
```javascript
// In MongoDB shell or Compass
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

### Test Features

✅ **Category Quiz**
- Go to Dashboard
- Click any category
- Take quiz with timer

✅ **Document Upload**
- Click upload section
- Upload a .txt or .pdf file
- Wait for AI to generate questions
- Take AI-generated quiz

✅ **Admin Panel**
- Login as admin
- Go to /admin
- View analytics
- Add new question

✅ **Leaderboard**
- Go to Leaderboard
- Try filtering by category
- See rankings

✅ **Analytics**
- Go to Analytics
- View personal performance
- See charts

---

## 📁 Important Files to Know

### Backend
| File | Purpose |
|------|---------|
| `server.js` | Main server entry point |
| `models/*` | Database schemas |
| `routes/*` | API endpoints |
| `.env` | Configuration |

### Frontend
| File | Purpose |
|------|---------|
| `src/App.jsx` | Main app component |
| `src/pages/*` | Page components |
| `src/components/*` | Reusable components |
| `src/context/AuthContext.jsx` | Authentication state |

---

## 🔧 Troubleshooting

### Issue: MongoDB Connection Failed

**Error**: `ECONNREFUSED 127.0.0.1:27017`

**Solution**:
```bash
# Start MongoDB
# Windows: mongod

# Or use MongoDB Atlas in .env:
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/quiz-platform
```

### Issue: OpenAI API Error

**Error**: `401 Unauthorized`

**Solution**:
1. Check API key is correct in `.env`
2. Ensure billing is enabled in OpenAI account
3. Generate new key if needed

### Issue: Port Already in Use

**Error**: `EADDRINUSE: address already in use :::5000`

**Solution**:
```bash
# Kill process on port 5000
# Windows: netstat -ano | findstr :5000
# Then: taskkill /PID <PID> /F

# Or change PORT in .env
PORT=5001
```

### Issue: CORS Error

**Error**: `Access to XMLHttpRequest blocked by CORS`

**Solution**: Check `FRONTEND_URL` in backend `.env`

### Issue: Node modules errors

**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 🎯 Next Steps

### For Development

1. **Explore Code**: Browse through `backend/routes` and `frontend/src/pages`
2. **Add Questions**: Use admin panel to add more quiz questions
3. **Customize**: Update colors, fonts, categories as needed
4. **Test**: Try all features and test edge cases
5. **Deploy**: Follow SETUP_GUIDE.md for deployment

### For Production

1. **Set strong JWT_SECRET**: 32+ character random string
2. **Use MongoDB Atlas**: Production-grade database
3. **Configure HTTPS**: Required for security
4. **Set CORS properly**: Update to your domain
5. **Enable rate limiting**: Prevent abuse
6. **Monitor errors**: Set up logging

---

## 📚 Documentation Files

| File | Content |
|------|---------|
| `README.md` | Project overview |
| `SETUP_GUIDE.md` | Detailed setup & deployment |
| `PROJECT_SUMMARY.md` | Feature checklist |
| `QUICK_REFERENCE.md` | Developer quick ref |
| `backend/README.md` | Backend documentation |
| `frontend/README.md` | Frontend documentation |

---

## 🛠️ Useful Commands

```bash
# Backend
npm run dev          # Start development
npm start           # Start production
npm run build       # Build for production

# Frontend
npm run dev         # Start development
npm run build       # Build for production
npm run preview     # Preview build

# Database
mongosh             # Start MongoDB shell
db.dropDatabase()   # Reset database
```

---

## ✨ Key Features to Explore

### 1. Category Quizzes
- 7 built-in categories
- Timed questions (2 min each)
- Instant scoring
- Progress tracking

### 2. AI Document Processing
- Upload PDF/DOCX/TXT
- AI generates unlimited questions
- Automatic topic detection
- Question difficulty classification

### 3. Admin Panel
- View system analytics
- Manually add questions
- Edit existing questions
- Monitor user activity

### 4. Leaderboard
- Global rankings
- Category filtering
- Score tracking
- Competition features

### 5. Analytics
- Personal performance metrics
- Category-wise statistics
- Visual charts
- Progress history

---

## 🔐 Security Notes

- ✅ Passwords are hashed before storage
- ✅ JWT tokens expire after 7 days
- ✅ Admin routes are protected
- ✅ File uploads are validated
- ✅ CORS is configured

**⚠️ For production:**
- Change JWT_SECRET to strong random string
- Use environment variables for all secrets
- Enable HTTPS
- Set up firewall rules
- Regular security audits

---

## 💡 Pro Tips

1. **Use Postman** for testing APIs: https://www.postman.com/
2. **MongoDB Compass** for database GUI: https://www.mongodb.com/products/compass
3. **VS Code Extensions**:
   - ES7+ React snippets
   - MongoDB for VS Code
   - Thunder Client (API testing)
4. **Keep `.env` secure** - never commit it
5. **Test on mobile** - use DevTools responsive mode
6. **Check console** for errors during development

---

## 📞 Quick Help

**Q: How do I reset the database?**
```javascript
// In MongoDB
db.dropDatabase()
```

**Q: How do I add admin role to a user?**
```javascript
// In MongoDB
db.users.updateOne(
  { email: "user@example.com" },
  { $set: { role: "admin" } }
)
```

**Q: How do I change the theme colors?**
- Edit `frontend/tailwind.config.js`
- Update color values
- Colors used: `#2563EB` (blue), `#FFFFFF` (white)

**Q: How do I add a new category?**
1. Update `backend/models/Question.js` enum
2. Update `frontend/pages/Dashboard.jsx` categories
3. Add icon in `categoryIcons` object
4. Restart both servers

**Q: How do I deploy to production?**
See `SETUP_GUIDE.md` - sections on Heroku/Vercel/VPS

---

## ✅ Verification Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] Can access http://localhost:5173
- [ ] Can register new account
- [ ] Can login
- [ ] Can see categories on dashboard
- [ ] Can access category quiz
- [ ] Can view leaderboard
- [ ] Admin account has admin role
- [ ] Admin panel is accessible
- [ ] Can upload a document
- [ ] Analytics page shows data

---

## 🎓 Learning Path

1. **Understand the flow**: User → Frontend → Backend → Database
2. **Explore Auth**: How JWT tokens work
3. **Learn Models**: MongoDB schema design
4. **Study Routes**: API endpoint structure
5. **Review Components**: React component hierarchy
6. **Try Customization**: Add features, modify UI

---

## 🎉 You're All Set!

Everything is ready to use. Start exploring, customizing, and building!

### Next Actions:
1. ✅ Start both servers
2. ✅ Create test accounts
3. ✅ Try each feature
4. ✅ Read through code
5. ✅ Plan customizations
6. ✅ Consider deployment

---

**Questions? Check the documentation files or reach out to the support resources listed in README.md**

**Happy coding! 🚀**

---

*Last updated: March 2026*
*Version: 1.0.0*
