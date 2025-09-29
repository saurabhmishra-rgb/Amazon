"use client";
import React from "react";
import { useAppSelector } from "@/lib/superbase/hooks/redux";
import { getCart } from "@/redux/cartSlice";

//  Define CartItem type (reuse globally if possible)
type CartItem = {
  id: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
};

const OrderSummary: React.FC = () => {
  const cart = useAppSelector(getCart) as CartItem[];

  // Calculate subtotal
  const subtotal = cart
    .reduce((acc, item) => acc + item.price * item.quantity, 0)
    .toFixed(2);

  return (
    <div className="flex justify-end mt-4">
      <div className="bg-gray-50 shadow-sm rounded-md p-3 w-full sm:w-64">
        <h2 className="text-md font-semibold mb-2">Order Summary</h2>

        <div className="flex justify-between font-medium text-sm">
          <span>Subtotal ({cart?.length || 0} items)</span>
          <span>₹{subtotal}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
