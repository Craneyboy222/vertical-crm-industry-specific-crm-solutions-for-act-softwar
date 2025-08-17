import React from 'react';
import { Typography } from '@mui/material';

interface MetricProps {
  label: string;
  value: number;
}

const Metric: React.FC<MetricProps> = ({ label, value }) => {
  return (
    <div aria-label="Metric Component">
      <Typography variant="h6" color="textSecondary">
        {label}
      </Typography>
      <Typography variant="h4" color="textPrimary">
        {value}
      </Typography>
    </div>
  );
};

export default Metric;