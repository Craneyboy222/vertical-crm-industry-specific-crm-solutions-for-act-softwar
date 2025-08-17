import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div className="min-h-screen px-4 py-8">
      <Head>
        <title>Product Detail - Enterprise CRM</title>
      </Head>
      <h1 className="text-3xl font-bold mb-6">Product Details</h1>
      <div className="bg-white shadow-md rounded-lg p-4">
        <h2 className="text-xl font-semibold mb-2">Product ID: {id}</h2>
        <p>More detailed information about the product goes here...</p>
      </div>
    </div>
  );
};

export default ProductDetailPage;