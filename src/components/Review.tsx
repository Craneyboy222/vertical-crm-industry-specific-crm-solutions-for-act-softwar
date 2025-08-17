import React from 'react';
import { Rating } from '@mui/material';

interface ReviewProps {
  value: number;
  max?: number;
  onChange?: (value: number) => void;
}

const Review: React.FC<ReviewProps> = ({ value, max = 5, onChange }) => {
  return <Rating value={value} max={max} onChange={(e, newValue) => onChange && onChange(newValue || 0)} aria-label="rating" />;
};

export default Review;