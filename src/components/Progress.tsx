import React from 'react';
import { LinearProgress, CircularProgress } from '@mui/material';

interface ProgressProps {
  type: 'linear' | 'circular';
  value?: number;
  max?: number;
  size?: number;
}

const Progress: React.FC<ProgressProps> = ({ type, value, max, size = 40 }) => {
  if (type === 'linear') {
    return <LinearProgress variant="determinate" value={(value || 0) / (max || 100) * 100} />;
  }

  return <CircularProgress variant="determinate" value={(value || 0) / (max || 100) * 100} size={size} />;
};

export default Progress;