import React from 'react';

interface RatingProps {
  value: number;
  onChange: (value: number) => void;
}

const Rating: React.FC<RatingProps> = ({ value, onChange }) => {
  const handleClick = (newValue: number) => {
    onChange(newValue);
  };

  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => handleClick(star)}
          className={`p-1 ${star <= value ? 'text-yellow-500' : 'text-gray-400'}`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default Rating;
