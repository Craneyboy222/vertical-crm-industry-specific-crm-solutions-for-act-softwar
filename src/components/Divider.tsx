import React from 'react';
import { Divider as MuiDivider } from '@mui/material';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  flexItem?: boolean;
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal', flexItem = false }) => {
  return <MuiDivider orientation={orientation} flexItem={flexItem} />;
};

export default Divider;