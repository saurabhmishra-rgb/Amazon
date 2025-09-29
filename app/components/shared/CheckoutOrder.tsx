'use client'
import React, { useEffect, useState } from 'react';
import { useAppSelector } from '@/lib/superbase/hooks/redux';
import { getCart } from '@/redux/cartSlice';
import { loadStripe } from '@stripe/stripe-js';
import axios from 'axios';
import { superbase } from '@/lib/superbase/product';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

const CheckoutOrder: React.FC = () => {
  const cart = useAppSelector(getCart);
  const [user, setUser] = useState<any>(null);

  // fetch user on mount
  useEffect(() => {
    const fetchUser = async () => {
      const { data, error } = await superbase.auth.getUser();
      if (error) {
        console.log("Error fetching user:", error.message);
        return;
      }
      setUser(data?.user ?? null);
    };
    fetchUser();
  }, []);

  const createStripeSessions = async () => {
    try {
      const stripe = await stripePromise;
      const checkoutSession = await axios.post("/api/checkout-sessions", {
        items: cart,
        email: user?.email,
      });

      const { sessionId } = checkoutSession.data;
      await stripe?.redirectToCheckout({ sessionId });
    } catch (err: any) {
      console.log("Stripe session creation failed:", err.message || err);
    }
  };

  // Calculate total price
  const totalPrice = cart.reduce(
    (total, item: any) => total + item.price,
    0
  );

  return (
    <div className="max-w-xl w-[70%] mx-auto p-6 bg-gray-350 shadow-lg rounded-xl">
      <h1 className="text-2xl text-yellow-400 font-bold mb-6 border-b pb-2">
        Order Summary
      </h1>

      <div className="space-y-4">
        {cart.map((product: any, index: number) => (
          <div
            key={index}
            className="flex justify-between items-center p-3 border rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
          >
            <h2 className="text-sm font-semibold font-medium">{product.title}</h2>
            <p className="text-gray-800 font-semibold">${product.price}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mt-6 pt-4 border-t">
        <span className="text-lg font-bold">Total:</span>
        <span className="text-lg font-semibold">${totalPrice}</span>
      </div>

      <button
        onClick={createStripeSessions}
        className="w-full mt-6 bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
      >
        Place Your Order
      </button>
    </div>
  );
};

export default CheckoutOrder;

