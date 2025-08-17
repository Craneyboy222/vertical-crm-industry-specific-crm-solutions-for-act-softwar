import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Button } from '@material-ui/core';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <Head>
        <title>Enterprise CRM</title>
        <meta name="description" content="Enterprise CRM application for managing your business" />
      </Head>
      <main className="text-center">
        <h1 className="text-4xl font-bold mb-8">Welcome to Enterprise CRM</h1>
        <Link href="/login">
          <Button variant="contained" color="primary">Login</Button>
        </Link>
        <Link href="/register">
          <Button variant="outlined" color="secondary" className="ml-4">Register</Button>
        </Link>
      </main>
    </div>
  );
};

export default HomePage;