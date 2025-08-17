import React from 'react';
import { Line } from 'react-chartjs-2';

interface ChartProps {
  data: any;
  options?: any;
  className?: string;
}

const Chart: React.FC<ChartProps> = ({ data, options, className }) => {
  return (
    <div className={className} aria-label="Data Chart">
      <Line data={data} options={options} />
    </div>
  );
};

export default Chart;