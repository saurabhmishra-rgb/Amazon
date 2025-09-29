import React from 'react'
import Image from 'next/image'

// Define Rating type (only the fields this component uses)
type RatingType = {
  count: number
  rating: number
}

interface RatingProps {
  Product?: RatingType
}

const Rating: React.FC<RatingProps> = ({ Product }) => {
  const parsedProduct = Product || { count: 0, rating: 0 }
  const stars = Math.max(0, Math.round(parsedProduct.rating)) // Ensure non-negative number

  return (
    <div className='flex items-center space-x-1'>
      {/* Render stars based on rating */}
      {Array.from({ length: stars }).map((_, index) => (
        <Image 
          key={index}   
          src="/star-icon.png" 
          alt="Rating"
          width={20}
          height={20}
        />
      ))}
      <h1>{parsedProduct.count}</h1> 
    </div>
  )
}

export default Rating
