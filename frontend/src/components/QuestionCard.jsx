import React from 'react';

export const QuestionCard = ({ question, selectedAnswer, onAnswerSelect, showResults, correctAnswer }) => {
  return (
    <div className="card">
      <h2 className="text-xl font-bold text-gray-800 mb-6">{question.questionText}</h2>
      
      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isCorrect = index === correctAnswer;
          const isWrong = isSelected && index !== correctAnswer;

          let bgClass = 'bg-gray-50 border-gray-300 hover:border-blue-500';
          if (showResults) {
            if (isCorrect) bgClass = 'bg-green-50 border-green-500';
            else if (isWrong) bgClass = 'bg-red-50 border-red-500';
          } else if (isSelected) {
            bgClass = 'bg-blue-50 border-blue-500';
          }

          return (
            <button
              key={index}
              onClick={() => !showResults && onAnswerSelect(index)}
              disabled={showResults}
              className={`w-full p-4 border-2 rounded-lg text-left transition ${bgClass} ${showResults ? 'cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="flex items-center">
                <span className="font-semibold mr-3">
                  {String.fromCharCode(65 + index)}.
                </span>
                <span>{option}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
