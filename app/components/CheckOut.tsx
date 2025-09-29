'use client'
import React from "react";
import Image from "next/image";
import { useAppSelector } from "@/lib/superbase/hooks/redux";
import { getCart } from "@/redux/cartSlice";
import CheckoutOrder from "./shared/CheckoutOrder";
import { useRouter } from 'next/navigation'

type CartItem = {
  id: string;
  title: string;
  price: number;
  image?: string;
  quantity?: number;
};

const CheckOut = () => {
  const cart = useAppSelector(getCart) as CartItem[];
  const router = useRouter();

  return (
    <div className="absolute top-0 bg-gray-300 w-full min-h-screen text-black">
      {/* Header */}
      <div className="w-[67%] border-b border-gray-200 flex items-center justify-between mx-auto py-4">
        <div className="flex items-center gap-101">
          <div
            onClick={() => {
              router.push("/");
            }}
          >
            <Image
              src="/amazon-logo.png"
              alt="amazon-logo"
              width={120}
              height={50}
            />
          </div>
          <h1 className="text-gray-600 py-10 font-bold text-2xl">Checkout</h1>
        </div>
      </div>

      {/* Body */}
      <div className="w-[90%] mx-auto flex mt-6 gap-6">
        {/* Left column (Delivery Address + Items) */}
        <div className="w-[65%] space-y-6">
          <div className="border border-gray-200 rounded-md p-4">
            <h2 className="font-bold text-lg mb-2">1. Delivery Address</h2>
            <p className="text-sm">
              Medusa Mishra <br />
              1234 React Street <br />
              Bangalore, India
            </p>
            <button className="text-blue-600 text-sm mt-2 hover:underline">
              Change
            </button>
          </div>

          {/* Items and Delivery */}
          <div className="border border-gray-200 rounded-md p-4">
            <h2 className="font-bold text-lg mb-2">2. Items and Delivery</h2>
            <div className="my-5">
              {cart.map((product: CartItem, i: number) => (
                <div key={i} className="flex my-5">
                  <Image
                    src={product.image?.trim() || "/placeholder.png"}
                    alt={product.title || "Product image"}
                    width={100}
                    height={100}
                  />
                  <div className="ml-2">
                    <h1 className="font-bold">{product.title}</h1>
                    <p className="text-2xl py-2 font-bold">
                      {`$${product.price}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Order Summary / Place Order */}
        <CheckoutOrder />
      </div>
    </div>
  );
};

export default CheckOut;
