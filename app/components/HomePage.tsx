"use client";
import React, { useEffect } from 'react';
import Image from 'next/image';
import { useSuperbase } from '@/lib/superbase/hooks/useSuperbase';
import CategoryWisedProduct from './shared/CategoryWisedProduct';

const HomePage = () => {
  const { mensClothing, getMensClothing, womensClothing, getWomensClothing } = useSuperbase();

  useEffect(() => {
    getMensClothing("men");
    getWomensClothing("women");
  }, [getMensClothing, getWomensClothing]);

  console.log("Mens Clothing:", mensClothing);
  console.log("Womens Clothing:", womensClothing);

  return (
    <div >
      <Image 
         style={{
        maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1), rgba(0,0,0,0))',
      }}
        src="https://images-eu.ssl-images-amazon.com/images/G/31/LEO/Jupiterphase1/RewardsPC_2X_-_3000x1200._CB799265737_.jpg"
        alt="Amazon Logo"
        width={10000}
        height={40}
        className="object-contain mx-auto"
      />
      <div className='w-[80%] mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5  gap-25 mt-10 relative -top-75'>
        {
          mensClothing.map((product: any) => (
            <div key={product.id}>
              <CategoryWisedProduct Product={product} />
            </div>
          ))
        }
      </div>

    </div>
  );
};

export default HomePage;
