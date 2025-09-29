"use client";

import React from "react";
import Image from "next/image";
import { useAppDispatch, useAppSelector } from "@/lib/superbase/hooks/redux";
import { getCart, removeFromCart, incrementQuantity, decrementQuantity } from "@/redux/cartSlice";
import OrderSummarry from "./shared/OrderSummarry";

//  Define CartItem type (or import from your Redux slice)
type CartItem = {
  id: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
};

const ShoppingCart: React.FC = () => {
  const cart = useAppSelector(getCart) as CartItem[];
  const reduxDispatch = useAppDispatch(); 
  
  // Calculate subtotal
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="text-black w-[75%]">
      <div className="flex justify-between items-center">
        <h1 className="font-bold text-2xl py-5">Shopping Cart</h1>
        <h1 className="font-md">Price</h1>
      </div>

      {cart.map((product: CartItem) => (
        <div
          key={product.id}
          className="flex justify-between border-b border-gray-300 py-5"
        >
          <div className="flex">
            <div>
              <Image
                src={product.image.trim() || "/placeholder.png"}
                alt={product.title}
                width={100}
                height={100}
              />
            </div>
            <div className="mx-5">
              <h1 className="font-md">{product.title}</h1>
              <p className="text-[#007600] my-1 font-bold text-xs">In stock</p>

              {/* Remove button now calls Redux dispatch */}
              <h1
                onClick={() => reduxDispatch(removeFromCart(product.id))}
                className="text-red-500 cursor-pointer"
              >
                Remove
              </h1>

              {/* Quantity controls */}
              <div className="flex items-center gap-2 my-2">
                <div
                  onClick={() => product.quantity > 1 && reduxDispatch(decrementQuantity(product.id))}
                  className="border border-gray-300 bg-gray-300 rounded-full w-6 h-6 flex items-center justify-center cursor-pointer"
                >
                  -
                </div>
                <div>{product.quantity}</div>
                <div
                  onClick={() => reduxDispatch(incrementQuantity(product.id))}
                  className="border border-gray-300 bg-gray-300 rounded-full w-6 h-6 flex items-center justify-center cursor-pointer"
                >
                  +
                </div>
              </div>
            </div>
          </div>

          <div>
            <h1 className="font-bold text-xl">{`$${product.price}`}</h1>
            <p className="text-xs py-1">
              M.R.P.: <span className="line-through">₹999.00 </span>
            </p>
          </div>
        </div>
      ))}

      {/* Subtotal */}
      <h1 className="text-right font-bold py-4">{`Subtotal (${cart.length} items): $${subtotal.toFixed(2)}`}</h1>

      {/* Order Summary Section */}
      <div>
        <OrderSummarry />
      </div>
    </div>
  );
};

export default ShoppingCart;
