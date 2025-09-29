import React from 'react'
import ProductCard from './ProductCard'

const SearcResult = ({ filterData }: { filterData: any }) => {
  return (
    <div className='w-[80%] mx-auto'>
      <div className='mt-10'>
        <div>
          <h1 className='font-bold text-2xl'>Results {filterData.length}</h1>
          <p>
            Results check each product page for other buying options. Price and other detail may vary based on product size and color.
          </p>
        </div>
        <div className='grid grid-cols-4 gap-2 '>
          {filterData?.map((product: any) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        
      </div>
    </div>
  )
}

export default SearcResult
