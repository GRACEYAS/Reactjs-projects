import React from 'react'
import { useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom';

function ProductDetails() {
     const { state } = useLocation();

     if(!state) return <h1>No product</h1>
  return (
    <div className='py-10 bg-gray-100 min-h-screen'>
  <h1 className='text-center text-4xl font-bold text-blue-900 mb-10'>
    Product Details
  </h1>
     <div className='flex md:flex-row max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 gap-6'>
       <div className='flex flex-col w-full md:w-1/2  transition duration-300 ease-in hover:scale-105 cursor-pointer'>
        <img className='h-72 object-contain' src={state.image} />
       </div>
       <div className='flex flex-col w-full md:w-1/2'>
        <h2 className='text-xl text-bold'>{state.title}</h2>
        <p className='mt-6 text-sm text-gray-600'>{state.description}</p>
        <p className='mt-6 text-4xl text-green-800'>{state.price}$</p>
        <Link to='/'><button className='mt-6 bg-black text-white rounded-xl p-4 cursor-pointer hover:bg-blue-900'>Continue shopping</button></Link>
       </div>
    </div>
</div>
  )
}

export default ProductDetails