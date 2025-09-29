'use client'
import React from 'react'
import Image from 'next/image'
import Rating from './Rating'
import { useAppDispatch } from '@/lib/superbase/hooks/redux'
import { addToCart } from '@/redux/cartSlice'
import { useRouter } from 'next/navigation'

//  Define Product type (reuse globally if possible)
type Product = {
  id: string
  title: string
  description?: string
  price: number
  image: string
  category?: string
  rating?: {
    rate: number
    count: number
  }
}

interface CategoryWisedProductProps {
  Product: Product
}

const CategoryWisedProduct: React.FC<CategoryWisedProductProps> = ({ Product }) => {
  const dispatch = useAppDispatch()
  const router = useRouter()

  return (
    <div className="text-black p-6 bg-white z-index-10 rounded-lg shadow-md hover:shadow-lg w-[250px] flex flex-col bg-gradient-to-t from-gray-100 to-white">
      
      {/* Product Image */}
      <div className="h-[250px] flex items-center justify-center p-4">
        <Image 
          src={Product.image.trim() || "/placeholder.png"}
          alt={Product.title}
          width={200}
          height={200}
          className="object-contain max-h-[220px] hover:scale-105 transition-transform"
        />
      </div>

      {/* Product Info */}
      <div className="px-4 flex flex-col gap-1">
        <h2 className="font-semibold hover:text-blue-500 text-xs text-gray-900">{Product.category}</h2>
        <h1 className="font-medium text-sm line-clamp-2">{Product.title}</h1>
        {/* <Rating rating={Product?.rating} /> */}
        <p className="font-bold text-lg text-gray-900">₹{Product.price}</p>
      </div>

      {/* Add to Cart Button */}
      <div className="px-4 pb-4">
        <button
          onClick={() => {
            dispatch(addToCart(Product))
            router.push('/cart')
          }}
          className="bg-yellow-400 w-full p-2 rounded-md font-bold hover:bg-yellow-500"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default CategoryWisedProduct
