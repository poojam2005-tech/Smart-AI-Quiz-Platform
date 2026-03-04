import React from 'react';

export const CategoryCard = ({ name, questionCount, icon, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="card cursor-pointer hover:scale-105 transform transition"
    >
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="text-xl font-bold text-gray-800">{name}</h3>
      <p className="text-gray-600 mt-2">{questionCount} questions</p>
    </div>
  );
};
