import React from 'react';
import Head from 'next/head';
import { Grid } from '@material-ui/core';

const ProductsPage: React.FC = () => {
  return (
    <div className="min-h-screen px-4 py-8">
      <Head>
        <title>Products - Enterprise CRM</title>
      </Head>
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      <Grid container spacing={4}>
        {/* Replace with actual product components */}
        <Grid item xs={12} md={6} lg={4}>
          <div className="bg-white shadow-md rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-2">Product 1</h2>
            <p>Description goes here...</p>
          </div>
        </Grid>
        <Grid item xs={12} md={6} lg={4}>
          <div className="bg-white shadow-md rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-2">Product 2</h2>
            <p>Description goes here...</p>
          </div>
        </Grid>
        <Grid item xs={12} md={6} lg={4}>
          <div className="bg-white shadow-md rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-2">Product 3</h2>
            <p>Description goes here...</p>
          </div>
        </Grid>
      </Grid>
    </div>
  );
};

export default ProductsPage;