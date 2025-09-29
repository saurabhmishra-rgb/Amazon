'use client'
import React from 'react';
import Link from 'next/link';

const Success: React.FC = () => {
  return (
    <div className="flex flex-col text-black  items-center justify-center h-screen bg-gray-400">
      <h1 className="text-3xl font-bold mb-4">Thank You for Your Order!</h1>
      <p className="text-lg mb-6">Your order has been successfully placed on Amazon.in.</p>
      <Link href="/" className="px-6 py-3 bg-yellow-600  text-white rounded hover:bg-yellow-700 transition">
        Back to Home
      </Link>
    </div>
  );
};

export default Success;
