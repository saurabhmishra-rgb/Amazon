import React from 'react'
import ShoppingCart from './ShoppingCart'
import ProceedToBuy from './shared/ProceedToBuy'  
const cart = () => {
  return (
    <div className='w-[90%] mx-auto mt-10'>
        <div className='flex w-full justify-between '>
      <ShoppingCart />
      <ProceedToBuy />
        </div>
    </div>
  )
}

export default cart
