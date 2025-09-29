"use client";

import React from "react";
import Image from "next/image";
import Rating from "./shared/Rating";

type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  image?: string; // optional now
  category?: string;
  rating?: {
    rate: number;
    count: number;
  };
};

interface SingleProductProps {
  singleProduct: Product | null; // allow null
}

const SingleProduct: React.FC<SingleProductProps> = ({ singleProduct }) => {
  if (!singleProduct) {
    // Show a placeholder or loading state until data is loaded
    return <p className="text-center py-10">Loading product...</p>;
  }

  return (
    <div className="w-[90%] md:w-[80%] mx-auto p-6 rounded-lg shadow-lg my-10 bg-white flex">
      <div className="flex flex-col md:flex-row md:items-start gap-8 text-gray-800">
        {/* Left: Product Image */}
        <div className="flex-shrink-0 flex justify-center">
          <Image
            className="rounded-lg object-contain"
            src={singleProduct.image || "/placeholder.png"}
            alt={singleProduct.title || "Product Image"}
            width={350}
            height={450}
          />
        </div>

        {/* Middle: Product Info */}
        <div className="flex flex-col flex-1 space-y-4 w-[20%]">
          <h1 className="font-bold text-3xl">{singleProduct.title}</h1>
          <p className="text-gray-600 leading-relaxed">{singleProduct.description}</p>
          {/* <Rating Product={singleProduct} /> */}
          <p className="font-bold text-3xl text-green-700">{`$${singleProduct.price}`}</p>

          {/* About section */}
          <div className="flex flex-col md:w-1/3 space-y-4 bg-gray-50 p-4 rounded-lg shadow-sm">
            <h2 className="font-bold text-xl">About this item</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>
                <span className="font-bold">Product Dimensions:</span> 25 x 33.5 x 43 cm; 300 g
              </li>
              <li>
                <span className="font-bold">Material:</span> Cotton blend
              </li>
              <li>
                <span className="font-bold">Care Instructions:</span> Hand wash only
              </li>
              <li>
                <span className="font-bold">Country of Origin:</span> India
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
