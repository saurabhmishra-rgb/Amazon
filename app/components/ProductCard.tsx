"use client";
import React from "react";
import Image from "next/image";
import Rating from "./shared/Rating";
import { useRouter } from "next/navigation";

// Define Product type
type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  rating?: {
    rate: number;
    count: number;
  };
};

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/Product/${product.id}`)}
      className="flex flex-col items-center justify-center bg-gray-150 h-fit rounded-md p-4 m-2 hover:scale-105 transition-transform duration-200 ease-in-out overflow-hidden cursor-pointer"
    >
      <Image
        className="mix-blend-multiply p-7"
        src={product.image?.trim() || "/placeholder.png"} // fallback image
        alt={product.title}
        width={200}
        height={300}
      />
      <h1 className="font-bold mt-2 text-center">{product.title}</h1>
      <p className="text-sm text-gray-600 text-center">
        {`${product.description.substring(0, 51)}...`}
      </p>

      {/* Rating expects an object with rate and count */}
      {/* <Rating
        Product={{
          ...product,
          rating: {
            rate: product.rating?.rate || 0,
            count: product.rating?.count || 0, // fallback count
          },
        }}
      /> */}

      <p className="font-bold text-2xl text-green-700">{`$${product.price}`}</p>
    </div>
  );
};

export default ProductCard;
