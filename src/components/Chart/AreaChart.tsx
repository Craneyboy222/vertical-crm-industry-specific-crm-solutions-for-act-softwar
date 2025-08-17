import React from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';
import { useState, useEffect } from 'react';
import { CircularProgress } from '@mui/material';
import { ChartData } from 'chart.js';

interface AreaChartProps {
  data: ChartData<'line'>;
  loading: boolean;
  error: string | null;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, loading, error }) => {
  if (loading) return <CircularProgress aria-label="Loading chart data" />;
  if (error) return <div aria-label="Error loading chart data">{error}</div>;

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    elements: {
      line: {
        tension: 0.4,
        fill: true,
      },
    },
  };

  return (
    <div className="w-full h-full">
      <Line data={data} options={options} aria-label="Area chart" />
    </div>
  );
};

export default AreaChart;
