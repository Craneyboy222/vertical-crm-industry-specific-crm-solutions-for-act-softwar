import React from 'react';
import Head from 'next/head';
import { Grid } from '@material-ui/core';
// Import custom components like DashboardWidgets

const DashboardPage: React.FC = () => {
  return (
    <div className="min-h-screen px-4 py-8">
      <Head>
        <title>Dashboard - Enterprise CRM</title>
      </Head>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <Grid container spacing={4}>
        {/* Replace with actual widget components */}
        <Grid item xs={12} md={6} lg={4}>
          <div className="bg-white shadow-md rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-2">Recent Contacts</h2>
            <p>Content goes here...</p>
          </div>
        </Grid>
        <Grid item xs={12} md={6} lg={4}>
          <div className="bg-white shadow-md rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-2">Recent Leads</h2>
            <p>Content goes here...</p>
          </div>
        </Grid>
        <Grid item xs={12} md={6} lg={4}>
          <div className="bg-white shadow-md rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-2">Recent Deals</h2>
            <p>Content goes here...</p>
          </div>
        </Grid>
      </Grid>
    </div>
  );
};

export default DashboardPage;