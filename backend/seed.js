import mongoose from 'mongoose';
import Question from './models/Question.js';
import dotenv from 'dotenv';

dotenv.config();

const sampleQuestions = [
  // General Knowledge
  {
    questionText: 'What is the capital of France?',
    options: ['London', 'Berlin', 'Paris', 'Madrid'],
    correctAnswer: 2,
    category: 'General Knowledge',
    difficulty: 'easy'
  },
  {
    questionText: 'Which planet is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    correctAnswer: 1,
    category: 'General Knowledge',
    difficulty: 'easy'
  },
  {
    questionText: 'Who wrote Romeo and Juliet?',
    options: ['Charles Dickens', 'Jane Austen', 'William Shakespeare', 'Mark Twain'],
    correctAnswer: 2,
    category: 'General Knowledge',
    difficulty: 'medium'
  },
  {
    questionText: 'What is the largest ocean in the world?',
    options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
    correctAnswer: 3,
    category: 'General Knowledge',
    difficulty: 'easy'
  },
  {
    questionText: 'In which year did World War II end?',
    options: ['1943', '1944', '1945', '1946'],
    correctAnswer: 2,
    category: 'General Knowledge',
    difficulty: 'easy'
  },
  {
    questionText: 'What is the smallest country in the world?',
    options: ['Monaco', 'Vatican City', 'Liechtenstein', 'Malta'],
    correctAnswer: 1,
    category: 'General Knowledge',
    difficulty: 'medium'
  },
  {
    questionText: 'Which element has the chemical symbol Au?',
    options: ['Silver', 'Gold', 'Aluminum', 'Argon'],
    correctAnswer: 1,
    category: 'General Knowledge',
    difficulty: 'medium'
  },

  // Science
  {
    questionText: 'What is the speed of light?',
    options: ['300,000 km/s', '150,000 km/s', '450,000 km/s', '600,000 km/s'],
    correctAnswer: 0,
    category: 'Science',
    difficulty: 'medium'
  },
  {
    questionText: 'Which gas do plants use for photosynthesis?',
    options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'],
    correctAnswer: 2,
    category: 'Science',
    difficulty: 'easy'
  },
  {
    questionText: 'What is the powerhouse of the cell?',
    options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi Apparatus'],
    correctAnswer: 2,
    category: 'Science',
    difficulty: 'easy'
  },
  {
    questionText: 'How many bones are in the human body?',
    options: ['186', '206', '226', '246'],
    correctAnswer: 1,
    category: 'Science',
    difficulty: 'medium'
  },
  {
    questionText: 'What is the most abundant element in the universe?',
    options: ['Oxygen', 'Helium', 'Hydrogen', 'Carbon'],
    correctAnswer: 2,
    category: 'Science',
    difficulty: 'hard'
  },
  {
    questionText: 'What is the pH of pure water?',
    options: ['5', '6', '7', '8'],
    correctAnswer: 2,
    category: 'Science',
    difficulty: 'medium'
  },
  {
    questionText: 'Which scientist discovered penicillin?',
    options: ['Marie Curie', 'Alexander Fleming', 'Louis Pasteur', 'Joseph Lister'],
    correctAnswer: 1,
    category: 'Science',
    difficulty: 'medium'
  },

  // Mathematics
  {
    questionText: 'What is the value of π (pi) approximately?',
    options: ['2.14', '3.14', '4.14', '5.14'],
    correctAnswer: 1,
    category: 'Mathematics',
    difficulty: 'easy'
  },
  {
    questionText: 'What is the square root of 144?',
    options: ['10', '11', '12', '13'],
    correctAnswer: 2,
    category: 'Mathematics',
    difficulty: 'easy'
  },
  {
    questionText: 'What is 15% of 200?',
    options: ['20', '25', '30', '35'],
    correctAnswer: 2,
    category: 'Mathematics',
    difficulty: 'easy'
  },
  {
    questionText: 'What is the sum of angles in a triangle?',
    options: ['90 degrees', '180 degrees', '270 degrees', '360 degrees'],
    correctAnswer: 1,
    category: 'Mathematics',
    difficulty: 'easy'
  },
  {
    questionText: 'What is the factorial of 5?',
    options: ['100', '110', '120', '130'],
    correctAnswer: 2,
    category: 'Mathematics',
    difficulty: 'medium'
  },
  {
    questionText: 'What is the derivative of x^3?',
    options: ['3x', '3x^2', 'x^2', '3x^3'],
    correctAnswer: 1,
    category: 'Mathematics',
    difficulty: 'hard'
  },
  {
    questionText: 'What is the value of log(100) base 10?',
    options: ['1', '2', '10', '100'],
    correctAnswer: 1,
    category: 'Mathematics',
    difficulty: 'medium'
  },

  // Social Studies
  {
    questionText: 'Who was the first President of India?',
    options: ['Jawaharlal Nehru', 'Dr. Rajendra Prasad', 'Sardar Vallabhbhai Patel', 'Lal Bahadur Shastri'],
    correctAnswer: 1,
    category: 'Social Studies',
    difficulty: 'medium'
  },
  {
    questionText: 'In which year did India gain independence?',
    options: ['1945', '1946', '1947', '1948'],
    correctAnswer: 2,
    category: 'Social Studies',
    difficulty: 'easy'
  },
  {
    questionText: 'Who is the author of the Indian Constitution?',
    options: ['Jawaharlal Nehru', 'B.R. Ambedkar', 'Vallabhbhai Patel', 'Rajendra Prasad'],
    correctAnswer: 1,
    category: 'Social Studies',
    difficulty: 'medium'
  },
  {
    questionText: 'What is the total number of states in India?',
    options: ['26', '28', '29', '31'],
    correctAnswer: 2,
    category: 'Social Studies',
    difficulty: 'easy'
  },
  {
    questionText: 'Which freedom fighter is known as Lokmanya?',
    options: ['Bal Gangadhar Tilak', 'Lala Lajpat Rai', 'Bipin Chandra Pal', 'Subhas Chandra Bose'],
    correctAnswer: 0,
    category: 'Social Studies',
    difficulty: 'hard'
  },
  {
    questionText: 'What is the capital of Japan?',
    options: ['Osaka', 'Tokyo', 'Kyoto', 'Hiroshima'],
    correctAnswer: 1,
    category: 'Social Studies',
    difficulty: 'easy'
  },
  {
    questionText: 'Which country hosted the first Olympic Games in the modern era?',
    options: ['France', 'Greece', 'Germany', 'Italy'],
    correctAnswer: 1,
    category: 'Social Studies',
    difficulty: 'medium'
  },

  // Computer Science
  {
    questionText: 'What does CPU stand for?',
    options: ['Central Personal Unit', 'Central Processing Unit', 'Central Program Unit', 'Core Processing Unit'],
    correctAnswer: 1,
    category: 'Computer Science',
    difficulty: 'easy'
  },
  {
    questionText: 'Which programming language is known as the "language of the web"?',
    options: ['Python', 'Java', 'JavaScript', 'C++'],
    correctAnswer: 2,
    category: 'Computer Science',
    difficulty: 'easy'
  },
  {
    questionText: 'What is the time complexity of binary search?',
    options: ['O(n)', 'O(log n)', 'O(n^2)', 'O(n log n)'],
    correctAnswer: 1,
    category: 'Computer Science',
    difficulty: 'hard'
  },
  {
    questionText: 'What does HTTP stand for?',
    options: ['Hyper Text Transfer Protocol', 'High Transfer Text Protocol', 'Hyper Transfer Text Program', 'High Tech Transfer Protocol'],
    correctAnswer: 0,
    category: 'Computer Science',
    difficulty: 'easy'
  },
  {
    questionText: 'Which data structure uses LIFO principle?',
    options: ['Queue', 'Stack', 'Array', 'Linked List'],
    correctAnswer: 1,
    category: 'Computer Science',
    difficulty: 'medium'
  },
  {
    questionText: 'What is the purpose of an index in a database?',
    options: ['Encryption', 'Faster data retrieval', 'Backup', 'Data validation'],
    correctAnswer: 1,
    category: 'Computer Science',
    difficulty: 'medium'
  },
  {
    questionText: 'Which sorting algorithm has O(n^2) worst-case complexity?',
    options: ['Merge Sort', 'Quick Sort', 'Bubble Sort', 'Heap Sort'],
    correctAnswer: 2,
    category: 'Computer Science',
    difficulty: 'hard'
  },

  // Current Affairs
  {
    questionText: 'Who is the current Secretary-General of the United Nations?',
    options: ['Ban Ki-moon', 'António Guterres', 'Kofi Annan', 'Dag Hammarskjöld'],
    correctAnswer: 1,
    category: 'Current Affairs',
    difficulty: 'medium'
  },
  {
    questionText: 'Which country hosted the FIFA World Cup in 2022?',
    options: ['Brazil', 'Russia', 'Qatar', 'Argentina'],
    correctAnswer: 2,
    category: 'Current Affairs',
    difficulty: 'medium'
  },
  {
    questionText: 'What is the name of the Indian space agency?',
    options: ['NASA', 'ESA', 'ISRO', 'CNSA'],
    correctAnswer: 2,
    category: 'Current Affairs',
    difficulty: 'easy'
  },
  {
    questionText: 'In which year was the Paris Climate Agreement signed?',
    options: ['2014', '2015', '2016', '2017'],
    correctAnswer: 1,
    category: 'Current Affairs',
    difficulty: 'medium'
  },
  {
    questionText: 'Who won the Nobel Prize in Physics in 2023?',
    options: ['John Hall', 'Pierre Agostini', 'Ferenc Krausz', 'All of the above'],
    correctAnswer: 3,
    category: 'Current Affairs',
    difficulty: 'hard'
  },
  {
    questionText: 'Which social media platform was founded by Mark Zuckerberg?',
    options: ['Twitter', 'Facebook', 'Instagram', 'LinkedIn'],
    correctAnswer: 1,
    category: 'Current Affairs',
    difficulty: 'easy'
  },
  {
    questionText: 'What is the name of the latest Mars rover by NASA?',
    options: ['Curiosity', 'Perseverance', 'Opportunity', 'Spirit'],
    correctAnswer: 1,
    category: 'Current Affairs',
    difficulty: 'medium'
  },

  // Logical Reasoning
  {
    questionText: 'If all roses are flowers and some flowers fade quickly, which statement is true?',
    options: ['All roses fade quickly', 'Some roses fade quickly', 'No roses fade quickly', 'Cannot be determined'],
    correctAnswer: 3,
    category: 'Logical Reasoning',
    difficulty: 'hard'
  },
  {
    questionText: 'Which number should replace the question mark? 2, 4, 6, 8, ?',
    options: ['9', '10', '11', '12'],
    correctAnswer: 1,
    category: 'Logical Reasoning',
    difficulty: 'easy'
  },
  {
    questionText: 'A is taller than B. C is shorter than B. Who is the tallest?',
    options: ['A', 'B', 'C', 'Cannot be determined'],
    correctAnswer: 0,
    category: 'Logical Reasoning',
    difficulty: 'easy'
  },
  {
    questionText: 'If you have a 5-liter jug and a 3-liter jug, how can you measure exactly 4 liters?',
    options: ['Fill 5L, pour into 3L twice', 'Fill 5L, pour into 3L, refill 5L, pour again', 'Fill 3L, pour into 5L, repeat', 'None of the above'],
    correctAnswer: 1,
    category: 'Logical Reasoning',
    difficulty: 'hard'
  },
  {
    questionText: 'Complete the series: A, C, E, G, ?',
    options: ['H', 'I', 'J', 'K'],
    correctAnswer: 2,
    category: 'Logical Reasoning',
    difficulty: 'medium'
  },
  {
    questionText: 'Which is the odd one out? Cat, Dog, Eagle, Fish',
    options: ['Cat', 'Dog', 'Eagle', 'Fish'],
    correctAnswer: 2,
    category: 'Logical Reasoning',
    difficulty: 'medium'
  },
  {
    questionText: 'If today is Wednesday, what day will it be in 100 days?',
    options: ['Friday', 'Saturday', 'Sunday', 'Thursday'],
    correctAnswer: 2,
    category: 'Logical Reasoning',
    difficulty: 'hard'
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/quiz-platform');
    console.log('Connected to MongoDB');

    // Clear existing questions
    await Question.deleteMany({});
    console.log('Cleared existing questions');

    // Insert sample questions
    await Question.insertMany(sampleQuestions);
    console.log(`✅ Seeded database with ${sampleQuestions.length} questions`);

    // Show category counts
    const categories = [
      'General Knowledge',
      'Science',
      'Mathematics',
      'Social Studies',
      'Computer Science',
      'Current Affairs',
      'Logical Reasoning'
    ];

    for (const category of categories) {
      const count = await Question.countDocuments({ category });
      console.log(`📚 ${category}: ${count} questions`);
    }

    await mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
