import React from 'react'
import Image from 'next/image'

const Rating = ({ Product }: { Product: any }) => {
  // Use Product directly if it's already an object
  const parsedProduct = Product || { count: 0, rating: 0 }

  console.log('The rating is as:-',parsedProduct)

  return (
    <div className='flex items-center space-x-1'>
      {Array(4).fill(1).map((Medusa, index) => (
        <Image 
          key={index}   
          src="/star-icon.png" 
          alt="Rating"
          width={20}
          height={20}
        />
      ))}
      <h1>{parsedProduct?.count}</h1> 
    </div>
  )
}

export default Rating
