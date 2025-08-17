import React from 'react';
import Head from 'next/head';
import { Grid } from '@material-ui/core';

const OrdersPage: React.FC = () => {
  return (
    <div className="min-h-screen px-4 py-8">
      <Head>
        <title>Orders - Enterprise CRM</title>
      </Head>
      <h1 className="text-3xl font-bold mb-6">Orders</h1>
      <Grid container spacing={4}>
        {/* Replace with actual order components */}
        <Grid item xs={12} md={6} lg={4}>
          <div className="bg-white shadow-md rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-2">Order 1</h2>
            <p>Details of order 1 go here...</p>
          </div>
        </Grid>
        <Grid item xs={12} md={6} lg={4}>
          <div className="bg-white shadow-md rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-2">Order 2</h2>
            <p>Details of order 2 go here...</p>
          </div>
        </Grid>
      </Grid>
    </div>
  );
};

export default OrdersPage;