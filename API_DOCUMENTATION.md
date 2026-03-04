# 📚 Complete API Documentation

## 🔐 Authentication

All protected routes require: `Authorization: Bearer <token>`

---

## Auth Routes

### 1. Register User
**POST** `/api/auth/register`

Request:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

Response (201):
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

Errors:
- 400: All fields required
- 400: User already exists
- 500: Server error

---

### 2. Login User
**POST** `/api/auth/login`

Request:
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

Response (200):
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

Errors:
- 400: Email and password required
- 404: User not found
- 400: Invalid credentials
- 500: Server error

---

### 3. Get Current User
**GET** `/api/auth/me`

Headers:
```
Authorization: Bearer <token>
```

Response (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

Errors:
- 401: No token provided
- 401: Invalid token
- 404: User not found

---

## Question Routes

### 1. Get Questions by Category
**GET** `/api/questions/category/:category?limit=7`

Parameters:
- `:category` - Category name (required)
- `?limit` - Number of questions (optional, default: 7)

Query Example:
```
GET /api/questions/category/General%20Knowledge?limit=10
```

Response (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "questionText": "What is the capital of India?",
    "options": ["Delhi", "Mumbai", "Bangalore", "Kolkata"],
    "correctAnswer": 0,
    "category": "General Knowledge",
    "difficulty": "easy",
    "source": "system"
  }
]
```

Errors:
- 404: No questions found for category
- 500: Server error

---

### 2. Get All Categories
**GET** `/api/questions/categories/list/all`

Response (200):
```json
[
  {
    "name": "General Knowledge",
    "questionCount": 25
  },
  {
    "name": "Science",
    "questionCount": 18
  }
]
```

---

### 3. Add Question (Admin Only)
**POST** `/api/questions/add`

Headers:
```
Authorization: Bearer <admin-token>
Content-Type: application/json
```

Request:
```json
{
  "questionText": "What is the capital of France?",
  "options": ["Paris", "Lyon", "Marseille", "Nice"],
  "correctAnswer": 0,
  "category": "General Knowledge",
  "difficulty": "easy"
}
```

Response (201):
```json
{
  "message": "Question added successfully",
  "question": {
    "_id": "507f1f77bcf86cd799439012",
    "questionText": "What is the capital of France?",
    "options": ["Paris", "Lyon", "Marseille", "Nice"],
    "correctAnswer": 0,
    "category": "General Knowledge",
    "difficulty": "easy",
    "source": "system"
  }
}
```

Errors:
- 401: No token provided
- 403: Access denied (not admin)
- 400: All fields required
- 400: Must have exactly 4 options

---

### 4. Update Question (Admin Only)
**PUT** `/api/questions/:id`

Headers:
```
Authorization: Bearer <admin-token>
Content-Type: application/json
```

Request:
```json
{
  "questionText": "Updated question text?",
  "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
  "correctAnswer": 1,
  "category": "General Knowledge",
  "difficulty": "medium"
}
```

Response (200):
```json
{
  "message": "Question updated successfully",
  "question": { /* updated question object */ }
}
```

Errors:
- 401: No token/Invalid token
- 403: Access denied
- 404: Question not found
- 400: Invalid data

---

### 5. Delete Question (Admin Only)
**DELETE** `/api/questions/:id`

Headers:
```
Authorization: Bearer <admin-token>
```

Response (200):
```json
{
  "message": "Question deleted successfully"
}
```

Errors:
- 401: No token/Invalid token
- 403: Access denied
- 404: Question not found

---

## Quiz Routes

### 1. Start Quiz
**GET** `/api/quiz/start/:category?limit=7`

Headers:
```
Authorization: Bearer <token>
```

Parameters:
- `:category` - Category name (required)
- `?limit` - Number of questions (optional, default: 7)

Response (200):
```json
{
  "category": "General Knowledge",
  "totalQuestions": 7,
  "questions": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "questionText": "What is the capital of India?",
      "options": ["Delhi", "Mumbai", "Bangalore", "Kolkata"],
      "difficulty": "easy"
    }
  ]
}
```

Errors:
- 401: No token/Invalid token
- 404: No questions found

---

### 2. Submit Quiz
**POST** `/api/quiz/submit`

Headers:
```
Authorization: Bearer <token>
Content-Type: application/json
```

Request:
```json
{
  "category": "General Knowledge",
  "source": "category",
  "documentId": null,
  "answers": [
    {
      "questionId": "507f1f77bcf86cd799439011",
      "selectedAnswer": 0
    },
    {
      "questionId": "507f1f77bcf86cd799439012",
      "selectedAnswer": 2
    }
  ],
  "timeTaken": 450
}
```

Response (201):
```json
{
  "message": "Quiz submitted successfully",
  "score": 2,
  "totalQuestions": 2,
  "percentage": 100,
  "attempt": {
    "_id": "507f1f77bcf86cd799439013",
    "userId": "507f1f77bcf86cd799439011",
    "category": "General Knowledge",
    "score": 2,
    "totalQuestions": 2,
    "timeTaken": 450,
    "attemptedAt": "2024-01-15T10:45:00Z"
  }
}
```

Errors:
- 401: No token/Invalid token
- 400: Missing required fields
- 500: Server error

---

### 3. Get Leaderboard
**GET** `/api/quiz/leaderboard?category=General%20Knowledge&source=category`

Query Parameters (optional):
- `?category` - Filter by category
- `?source` - Filter by source (category/document)

Response (200):
```json
[
  {
    "rank": 1,
    "userId": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "totalScore": 450,
    "averageScore": 90,
    "totalAttempts": 5,
    "latestAttempt": "2024-01-15T10:45:00Z"
  },
  {
    "rank": 2,
    "userId": "507f1f77bcf86cd799439012",
    "name": "Jane Smith",
    "totalScore": 380,
    "averageScore": 76,
    "totalAttempts": 5,
    "latestAttempt": "2024-01-15T10:30:00Z"
  }
]
```

Errors:
- 500: Server error

---

### 4. Get User Quiz History
**GET** `/api/quiz/history`

Headers:
```
Authorization: Bearer <token>
```

Response (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "userId": "507f1f77bcf86cd799439011",
    "category": "General Knowledge",
    "source": "category",
    "score": 6,
    "totalQuestions": 7,
    "timeTaken": 450,
    "attemptedAt": "2024-01-15T10:45:00Z"
  }
]
```

Errors:
- 401: No token/Invalid token
- 500: Server error

---

## Document Routes

### 1. Upload Document
**POST** `/api/document/upload`

Headers:
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

Form Data:
```
document: <file> (PDF, DOCX, DOC, or TXT)
```

Response (201):
```json
{
  "message": "Document uploaded and questions generated successfully",
  "document": {
    "_id": "507f1f77bcf86cd799439014",
    "fileName": "study_guide.pdf",
    "totalGeneratedQuestions": 25
  },
  "questionsCount": 25
}
```

Errors:
- 400: No file uploaded
- 413: File too large (max 10MB)
- 415: Invalid file type
- 401: No token/Invalid token
- 500: Error parsing file

---

### 2. Get Document Quiz
**GET** `/api/document/quiz/:documentId?limit=10`

Headers:
```
Authorization: Bearer <token>
```

Parameters:
- `:documentId` - Document ID (required)
- `?limit` - Number of questions (optional, default: 10)

Response (200):
```json
{
  "documentId": "507f1f77bcf86cd799439014",
  "totalQuestions": 25,
  "questions": [
    {
      "_id": "507f1f77bcf86cd799439015",
      "questionText": "AI-generated question from document?",
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
      "difficulty": "medium"
    }
  ]
}
```

Errors:
- 404: No questions found
- 401: No token/Invalid token
- 500: Server error

---

### 3. Get User Documents
**GET** `/api/document/my-documents`

Headers:
```
Authorization: Bearer <token>
```

Response (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439014",
    "fileName": "study_guide.pdf",
    "fileType": "pdf",
    "uploadedBy": "507f1f77bcf86cd799439011",
    "uploadDate": "2024-01-15T10:30:00Z",
    "totalGeneratedQuestions": 25
  }
]
```

Errors:
- 401: No token/Invalid token
- 500: Server error

---

## Analytics Routes

### 1. Get Overview (Admin Only)
**GET** `/api/analytics/overview`

Headers:
```
Authorization: Bearer <admin-token>
```

Response (200):
```json
{
  "totalUsers": 45,
  "totalQuestions": 350,
  "totalAttempts": 890,
  "averageScore": 72,
  "categoryAttempts": [
    {
      "_id": "General Knowledge",
      "count": 245,
      "avgScore": 75
    },
    {
      "_id": "Science",
      "count": 189,
      "avgScore": 68
    }
  ]
}
```

Errors:
- 401: No token/Invalid token
- 403: Access denied (not admin)
- 500: Server error

---

### 2. Get Category Analytics (Admin Only)
**GET** `/api/analytics/category`

Headers:
```
Authorization: Bearer <admin-token>
```

Response (200):
```json
[
  {
    "_id": "General Knowledge",
    "attempts": 245,
    "averageScore": 75,
    "highestScore": 100,
    "lowestScore": 10
  },
  {
    "_id": "Science",
    "attempts": 189,
    "averageScore": 68,
    "highestScore": 95,
    "lowestScore": 15
  }
]
```

Errors:
- 401: No token/Invalid token
- 403: Access denied
- 500: Server error

---

### 3. Get User Analytics
**GET** `/api/analytics/user`

Headers:
```
Authorization: Bearer <token>
```

Response (200):
```json
{
  "overallStats": {
    "totalAttempts": 12,
    "averageScore": 82,
    "highestScore": 95
  },
  "categoryPerformance": [
    {
      "_id": "General Knowledge",
      "attempts": 5,
      "averageScore": 84,
      "highestScore": 95
    },
    {
      "_id": "Science",
      "attempts": 3,
      "averageScore": 78,
      "highestScore": 88
    }
  ]
}
```

Errors:
- 401: No token/Invalid token
- 500: Server error

---

## Health Check

### Server Health
**GET** `/api/health`

Response (200):
```json
{
  "message": "✅ Backend is running"
}
```

---

## Error Response Format

All errors follow this format:

```json
{
  "message": "Error description"
}
```

### Common HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - No/invalid token |
| 403 | Forbidden - No permission |
| 404 | Not Found - Resource not found |
| 413 | Payload Too Large - File too big |
| 415 | Unsupported Media Type - Wrong file type |
| 500 | Server Error - Internal error |

---

## Token Format

JWT tokens are in format:
```
Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI1MDdmMWY3N2JjZjg2Y2Q3OTk0MzkwMTEiLCJyb2xlIjoidXNlciIsImlhdCI6MTcwNTMxMzAzMCwiZXhwIjoxNzA1OTE4ODMwfQ.abcdef...
```

Decoded payload:
```json
{
  "userId": "507f1f77bcf86cd799439011",
  "role": "user",
  "iat": 1705313030,
  "exp": 1705918830
}
```

Token expires after 7 days.

---

## Testing with Postman/cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "testpass123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "testpass123"
  }'
```

### Get Categories
```bash
curl -X GET http://localhost:5000/api/questions/categories/list/all
```

### Get Questions
```bash
curl -X GET "http://localhost:5000/api/questions/category/General%20Knowledge" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Submit Quiz
```bash
curl -X POST http://localhost:5000/api/quiz/submit \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "category": "General Knowledge",
    "source": "category",
    "answers": [
      {"questionId": "507f1f77bcf86cd799439011", "selectedAnswer": 0}
    ],
    "timeTaken": 300
  }'
```

---

## Rate Limiting Recommendations

For production, implement rate limiting:
- Auth endpoints: 5 requests/minute
- Quiz endpoints: 100 requests/minute
- Upload endpoint: 10 requests/minute
- Analytics endpoints: 50 requests/minute

---

*API Documentation v1.0 - Last Updated: March 2026*
