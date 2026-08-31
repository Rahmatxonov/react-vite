import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div>
      <h1 className="text-center text-red-600 text-[50px]">
        404 Sahifa topilmadi😦
      </h1>
      <button
        onClick={() => navigate('/')}
        className="border-2 border-black hover:bg-gray-500 cursor-pointer"
      >
        Back to home
      </button>
    </div>
  );
};

export default NotFound;
