"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import { useSuperbase } from "@/lib/superbase/hooks/useSuperbase";
import CategoryWisedProduct from "./shared/CategoryWisedProduct";

// Shared Product type
type Product = {
  id: string;
  title: string;
  price: number;
  description?: string;
  image?: string;
  category?: string;
};

const HomePage: React.FC = () => {
  const {
    mensClothing,
    getMensClothing,
    womensClothing,
    getWomensClothing,
  } = useSuperbase();

  useEffect(() => {
    getMensClothing("men");
    getWomensClothing("women");
  }, [getMensClothing, getWomensClothing]);

  console.log("Mens Clothing:", mensClothing);
  console.log("Womens Clothing:", womensClothing);

  return (
    <div>
      <Image
        style={{
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1), rgba(0,0,0,0))",
        }}
        src="https://images-eu.ssl-images-amazon.com/images/G/31/LEO/Jupiterphase1/RewardsPC_2X_-_3000x1200._CB799265737_.jpg"
        alt="Amazon Banner"
        width={10000}
        height={400}
        className="object-contain mx-auto"
      />

      {/* Mens Clothing Section */}
      <div className="w-[80%] mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-10 relative -top-35">
        {mensClothing.map((product: Product) => (
          <div key={product.id}>
            <CategoryWisedProduct
              Product={{
                ...product,
                image: product.image || "/default-image.png", // fallback if undefined
              }}
            />
          </div>
        ))}
      </div>

      {/* Womens Clothing Section */}
      {/* Uncomment and apply the same fix if needed */}
      {/* <div className="w-[80%] mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-10">
        {womensClothing.map((product: Product) => (
          <div key={product.id}>
            <CategoryWisedProduct
              Product={{
                ...product,
                image: product.image || "/default-image.png",
              }}
            />
          </div>
        ))}
      </div> */}
    </div>
  );
};

export default HomePage;
