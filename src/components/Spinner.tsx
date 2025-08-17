import React from 'react';
import { CircularProgress } from '@mui/material';

interface SpinnerProps {
  size?: number;
  color?: 'primary' | 'secondary' | 'inherit';
}

const Spinner: React.FC<SpinnerProps> = ({ size = 40, color = 'primary' }) => {
  return <CircularProgress size={size} color={color} role="progressbar" />;
};

export default Spinner;