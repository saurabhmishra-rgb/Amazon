"use client";

import React, { useEffect } from "react";
import SingleProduct from "../../components/singleProduct";
import { useParams } from "next/navigation";
import { useSuperbase } from "@/lib/superbase/hooks/useSuperbase";
import AddToCart from "@/app/components/AddToCart";

const ProductPage = () => {
  const { id } = useParams();
  const { singleProduct, getSingleProduct } = useSuperbase();

  useEffect(() => {
    if (id && !Array.isArray(id)) { // type guard
      getSingleProduct(id);
    }
  }, [id, getSingleProduct]);

  // Provide fallback values so components always get valid props
  const safeProduct = singleProduct
    ? {
        ...singleProduct,
        description: singleProduct.description || "No description available",
        image: singleProduct.image || "/default-image.png",
      }
    : null;

  return (
    <div className="flex flex-col md:flex-row gap-10 p-5 text-black">
      <SingleProduct singleProduct={safeProduct} />
      <div className="w-[30%] mx-auto">
        <AddToCart singleProduct={safeProduct} />
      </div>
    </div>
  );
};

export default ProductPage;
