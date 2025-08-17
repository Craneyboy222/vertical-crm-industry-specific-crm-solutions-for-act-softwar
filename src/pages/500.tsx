import React from 'react';
import Link from 'next/link';

const Custom500 = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold">500 - Server-side error occurred</h1>
      <p>An unexpected error occurred on the server.</p>
      <Link href="/">
        <a className="text-blue-500 hover:underline mt-4">Go back home</a>
      </Link>
    </div>
  );
};

export default Custom500;
