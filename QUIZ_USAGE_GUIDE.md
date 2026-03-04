# Quiz Platform - Usage Guide

## 🎓 Two Ways to Take Quizzes

### 1. **Category-Based Quizzes** (Pre-populated Questions)
Click on any of the 7 category cards to take a quiz with pre-existing questions:

#### Available Categories:
- 🌍 **General Knowledge** - 7 questions
- 🔬 **Science** - 7 questions
- 📐 **Mathematics** - 7 questions
- 📚 **Social Studies** - 7 questions
- 💻 **Computer Science** - 7 questions
- 📰 **Current Affairs** - 7 questions
- 🧩 **Logical Reasoning** - 7 questions

#### How it works:
1. Go to Dashboard
2. Click on any category card
3. System loads 7 pre-defined multiple-choice questions
4. Answer all questions within the time limit (2 minutes per question)
5. Submit and view your score and results
6. See which questions you got right/wrong
7. Results are saved to your profile analytics

#### Question Details:
- **Format**: 4-option multiple-choice
- **Time Limit**: 2 minutes per question (14 minutes total for 7 questions)
- **Scoring**: 1 point per correct answer
- **Difficulty Levels**: Easy, Medium, Hard
- **Question Count**: 7 questions per category (customizable)

---

### 2. **Document-Based Quizzes** (AI-Generated from PDFs)
Upload a document (PDF, DOCX, or TXT file) to generate AI questions from it:

#### How it works:
1. Go to Dashboard
2. Scroll down to the "Upload Document" section
3. Drag & drop or select a PDF/DOCX/TXT file (max 10MB)
4. System processes the document:
   - Extracts text from the file
   - Chunks text into manageable sections (2000 characters each)
   - Generates MCQs using AI (in demo mode: generates sample questions)
5. Questions are created from the document content
6. Take the quiz based on the uploaded document
7. Results are linked to the original document

#### Supported File Formats:
- 📄 **PDF** - Portable Document Format
- 📝 **DOCX** - Microsoft Word (2007+)
- 🗂️ **TXT** - Plain Text Files

#### File Restrictions:
- Maximum file size: 10MB
- Only text-based documents supported
- Minimum content: At least 100 characters

#### AI Question Generation (Demo Mode):
In demo mode (without OpenAI API key), the system generates 2 sample questions:
- Question 1: "What is the main topic of the uploaded document?"
- Question 2: "Which technology is most important?"

#### With Real OpenAI API Key:
When configured with a real OpenAI API key:
- System generates 5 questions per text chunk
- Questions are based on the actual document content
- Multiple question attempts from different chunks
- Higher accuracy and relevance

---

## 📊 Quiz Features

### Question Display:
```
Question 1 of 7
[Question Text]
○ Option A
○ Option B  
○ Option C
○ Option D
```

### Navigation:
- **Next Button**: Move to the next question
- **Previous Button**: Go back to review previous answers
- **Progress Bar**: Visual indication of progress
- **Timer**: Countdown showing remaining time

### Visual Feedback:
- ✅ Green highlight for correct answers
- ❌ Red highlight for incorrect answers
- 🔵 Blue for your selected answer during quiz
- Points accumulate as you answer correctly

---

## 📈 After Quiz Completion

### Results Summary Shows:
- **Score**: Number of correct answers out of total
- **Percentage**: Your performance percentage
- **Category/Topic**: What you took the quiz on
- **Time Taken**: How much time you used
- **Questions Breakdown**: Which questions you got right/wrong

### Actions Available:
- 📊 View detailed analytics in Analytics page
- 🏆 Check your ranking on Leaderboard
- 🔄 Retake the quiz
- 📚 Go back to Dashboard to try another category

---

## 🎯 Sample Quiz Data

### Pre-populated Database Contains:
- **Total Questions**: 49 questions
- **Categories**: 7 different categories
- **Questions per Category**: 7 questions each
- **Difficulty Distribution**: 
  - Easy: ~30%
  - Medium: ~45%
  - Hard: ~25%

### Sample Questions Include:
- History & Geography
- Science & Nature
- Mathematics
- Technology & Computers
- Current Events
- Logic Puzzles
- General Knowledge

---

## 🚀 Getting Started

### First Time Users:
1. **Register**: Create a new account at `http://localhost:5173/register`
2. **Login**: Use your credentials to log in
3. **Try Category Quiz**: Click "General Knowledge" to test with preset questions
4. **Upload Document**: Use the upload feature to test AI question generation
5. **View Analytics**: Check your performance on the Analytics page

### Quick Test Flow:
1. Register → `email@test.com` | `password123`
2. Click "General Knowledge" → Answer 7 questions → Submit
3. View results and score
4. Go back to Dashboard
5. Upload a PDF/TXT file → Answer generated questions
6. Check Analytics to see both quiz attempts

---

## 💡 Tips for Best Experience

### Category Quizzes:
- Read questions carefully before answering
- Use the timer to pace yourself (2 min per question)
- You can go back to previous questions before submitting
- Try different categories to build overall knowledge

### Document Quizzes:
- Upload clear, text-based documents
- Avoid images-only PDFs (they can't be processed)
- Smaller documents (1-5 pages) process faster
- More structured documents generate better questions

---

## 🔧 Advanced Features

### Admin Features (if admin account):
- Add new questions manually
- Edit/delete existing questions
- View analytics for all users
- Manage categories

### User Analytics:
- Track quiz attempts over time
- See performance by category
- View average scores
- Compare with other users on Leaderboard

### Leaderboard:
- Global rankings based on scores
- Filter by category
- See top performers
- Track your position

---

## ❓ FAQ

**Q: Can I retake a quiz?**
A: Yes! You can take the same category quiz multiple times. Each attempt is recorded.

**Q: What if I run out of time?**
A: The quiz auto-submits when time expires. Unanswered questions count as incorrect.

**Q: Can I edit my answers?**
A: Yes, before submitting, you can go back to any question and change your answer.

**Q: Are document questions saved permanently?**
A: Yes, once generated from a document, those questions are stored and can be retaken.

**Q: Can I download my results?**
A: Results are stored in your profile. Use Analytics page to review performance.

---

## 📱 Responsive Design

The platform works on:
- 📱 Mobile (320px and up)
- 📱 Tablets (768px and up)
- 💻 Desktops (1024px and up)
- 🖥️ Large screens (1920px and up)

All quiz features are fully functional on all screen sizes!

