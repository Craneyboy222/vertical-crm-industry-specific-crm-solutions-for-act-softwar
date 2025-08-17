import React from 'react';
import CircularProgress from '@mui/material/CircularProgress';

const Loading: React.FC = () => (
  <div role="status" aria-label="Loading" className="flex items-center justify-center h-full">
    <CircularProgress />
  </div>
);

export default Loading;