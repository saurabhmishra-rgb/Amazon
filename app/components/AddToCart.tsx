"use client";

import Image from "next/image";
import React from "react";
import PrimeLogo from "../../public/Prime-Logo.png";
import { useAppDispatch } from "@/lib/superbase/hooks/redux";
import { addToCart } from "@/redux/cartSlice";
import { useRouter } from "next/navigation";

type CartItemType = {
  id: string;
  title: string;
  price: number; // required
  description?: string;
  image?: string;
  quantity?: number;
};

interface AddToCartProps {
  singleProduct?: CartItemType | null; // allow null/undefined
}

const AddToCart: React.FC<AddToCartProps> = ({ singleProduct }) => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  //  Early return if product is missing
  if (!singleProduct) return <p>Loading product...</p>;

  return (
    <div className="border border-gray-300 rounded-md w-[60%] mx-50 max-w-sm p-4 text-sm shadow-sm">
      {/* Prime Logo */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-3">
        <Image src={PrimeLogo} alt="prime_logo" width={40} height={40} />
        <p className="text-xs text-gray-700">Amazon Prime</p>
      </div>

      {/* Price & Stock */}
      <div className="mt-3">
        <h2 className="text-xl font-semibold text-red-600">
          ₹{singleProduct.price}
        </h2>
        <p className="text-green-700 font-medium mt-1">In stock</p>
      </div>

      {/* Delivery Information */}
      <div className="mt-3 space-y-2 text-xs text-gray-600">
        <p>
          <span className="text-[#147C8F] font-medium">Free delivery</span>{" "}
          Tuesday, <span className="font-semibold">24 September</span>.{" "}
          <span className="text-[#147C8F] cursor-pointer">Details</span>
        </p>
        <p>
          Or fastest delivery <span className="font-semibold">Tomorrow</span>, 23
          September. Order within{" "}
          <span className="text-green-700 font-semibold">11 hrs 11 mins</span>.{" "}
          <span className="text-[#147C8F] cursor-pointer">Details</span>
        </p>
        <p>
          Delivery to{" "}
          <span className="font-medium">
            Medusa - Kalyan Hanuman Nagar Colony, Mumbai Maharashtra 400086
          </span>
        </p>
      </div>

      {/* Buttons */}
      <div className="mt-4 flex flex-col gap-2">
        <button
          onClick={() => {
            dispatch(
              addToCart({
                ...singleProduct,
                image: singleProduct.image || "/default-image.png",
              })
            );
            router.push("/cart");
          }}
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-2 rounded-full shadow-sm"
        >
          Add to Cart
        </button>
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 rounded-full shadow-sm">
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default AddToCart;
