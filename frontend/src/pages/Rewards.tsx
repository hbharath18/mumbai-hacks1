import React from 'react';

const Rewards = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-blue-600">Rewards Page</h1>
      <p className="mt-4 text-gray-600">Your rewards and points will appear here!</p>
      <div className="mt-8 p-6 bg-white rounded-lg shadow-md">
        <p className="text-xl">🏆 Current Points: 0</p>
      </div>
    </div>
  );
};

export default Rewards;