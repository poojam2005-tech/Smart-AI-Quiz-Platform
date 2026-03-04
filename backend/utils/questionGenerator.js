import { OpenAI } from 'openai';

let client;
try {
  client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'sk-demo-mode'
  });
} catch (error) {
  console.warn('OpenAI client initialization warning - using demo mode');
  client = null;
}

export const generateQuestionsFromText = async (text, difficulty = 'medium') => {
  try {
    // Demo mode - generate mock questions if OpenAI API key not available
    if (!client || !process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'sk-demo-mode') {
      console.log('Running in demo mode - generating sample questions');
      const demoQuestions = [
        {
          questionText: 'What is the main topic of the uploaded document?',
          options: ['AI & Machine Learning', 'Web Development', 'General Knowledge', 'Data Science'],
          correctAnswer: 0,
          difficulty: difficulty
        },
        {
          questionText: 'Which technology is most important?',
          options: ['Python', 'JavaScript', 'Java', 'Go'],
          correctAnswer: 1,
          difficulty: difficulty
        }
      ];
      return demoQuestions;
    }

    const prompt = `
You are an expert question generator. Based on the provided text, generate exactly 5 unique multiple-choice questions with 4 options each.

Text Content:
${text}

Requirements:
1. Each question must have exactly 4 options (A, B, C, D)
2. Mark the correct answer with its index (0, 1, 2, or 3)
3. Questions should be of ${difficulty} difficulty
4. Avoid duplicates
5. Return ONLY valid JSON array format

Return ONLY a JSON array like this format:
[
  {
    "questionText": "Question here?",
    "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
    "correctAnswer": 0,
    "difficulty": "${difficulty}"
  }
]

Generate the questions now:`;

    const response = await client.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000
    });

    const content = response.choices[0].message.content;
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    
    if (!jsonMatch) {
      throw new Error('No valid JSON found in response');
    }

    const questions = JSON.parse(jsonMatch[0]);
    return questions;
  } catch (error) {
    throw new Error(`Error generating questions: ${error.message}`);
  }
};

export const generateQuestionsFromChunks = async (chunks) => {
  const allQuestions = [];
  
  for (const chunk of chunks) {
    try {
      const questions = await generateQuestionsFromText(chunk, 'medium');
      allQuestions.push(...questions);
    } catch (error) {
      console.error('Error generating questions for chunk:', error.message);
    }
  }

  return allQuestions;
};
