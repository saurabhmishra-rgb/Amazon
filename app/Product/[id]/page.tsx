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
    if (id) {
      getSingleProduct(Number(id));
    }
  }, [id, getSingleProduct]); // added getSingleProduct to dependency array

  console.log("Single product data:", singleProduct);

  return (
    <div className="flex flex-col md:flex-row gap-10 p-5 text-black">
      <SingleProduct singleProduct={singleProduct} />
      <div className="w-[30%] mx-auto">
        <AddToCart singleProduct={singleProduct} />
      </div>
    </div>
  );
};

export default ProductPage;
