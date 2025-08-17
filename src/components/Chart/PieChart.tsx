import React from 'react';
import { Pie } from 'react-chartjs-2';
import 'chart.js/auto';
import { useState, useEffect } from 'react';
import { CircularProgress } from '@mui/material';
import { ChartData } from 'chart.js';

interface PieChartProps {
  data: ChartData<'pie'>;
  loading: boolean;
  error: string | null;
}

const PieChart: React.FC<PieChartProps> = ({ data, loading, error }) => {
  if (loading) return <CircularProgress aria-label="Loading chart data" />;
  if (error) return <div aria-label="Error loading chart data">{error}</div>;

  return (
    <div className="w-full h-full">
      <Pie data={data} options={{ responsive: true, maintainAspectRatio: false }} aria-label="Pie chart" />
    </div>
  );
};

export default PieChart;
