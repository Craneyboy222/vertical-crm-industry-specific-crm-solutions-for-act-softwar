import React from 'react';
import { Grid, Paper, Typography } from '@mui/material';
import Metric from './Metric';

interface StatsProps {
  metrics: { label: string; value: number; }[];
}

const Stats: React.FC<StatsProps> = ({ metrics }) => {
  return (
    <Grid container spacing={3} aria-label="Statistics Overview">
      {metrics.map((metric, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <Paper variant="outlined" className="p-4">
            <Metric label={metric.label} value={metric.value} />
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
};

export default Stats;