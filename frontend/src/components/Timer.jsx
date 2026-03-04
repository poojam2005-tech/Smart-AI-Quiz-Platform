import React from 'react';

export const Timer = ({ seconds, isActive }) => {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <div className={`text-2xl font-bold ${isActive ? 'text-red-600' : 'text-gray-700'}`}>
      ⏱️ {String(minutes).padStart(2, '0')}:{String(secs).padStart(2, '0')}
    </div>
  );
};
