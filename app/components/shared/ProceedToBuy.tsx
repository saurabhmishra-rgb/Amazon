'use client'
import React from "react";
import OrderSummarry from "./OrderSummarry";
import { useRouter } from "next/navigation";
const ProceedToBuy = () => {
  const router=useRouter();
  return (
    <div className="text-black w-[20%] p-4 bg-white shadow-md rounded-md space-y-4">
      {/* Free delivery message */}
      <p className="text-xs">
        <span className="text-[#0b7b3c] font-bold">
          Your order is eligible for FREE Delivery
        </span>
        . Choose FREE Delivery option at checkout.
      </p>

      {/* Subtotal / Order Summary */}
      <div className="bg-gray-50 p-4 rounded-md shadow-sm">
        <OrderSummarry />
      </div>

      {/* Checkout button */}
      <button onClick={()=>{
        router.push('/checkout')
      }} className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-4 rounded-md mt-2">
        Proceed to Buy
      </button>
    </div>
  );
};

export default ProceedToBuy;
