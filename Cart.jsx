import React from 'react'
import DeleteIcon from '@mui/icons-material/Delete';
import LocalGroceryStoreIcon from '@mui/icons-material/LocalGroceryStore';
import { Link } from 'react-router-dom'
import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied';

function Cart({ cart, setCart }) {

    const deleteCartItem = (item) => {
        const confirmDelete = window.confirm("Are you sure want to delete this item");

        if (confirmDelete) {
            const updatedCart = cart.filter((cartItem) => (
                cartItem.id !== item.id
            ));
            setCart(updatedCart);
        }
    }

    const totalAmount = cart.reduce((total, item) => (
        total + Number(item.price) * (item.quantity || 1)
    ), 0);

    const discount = totalAmount * 0.10;
    const finalAmount = totalAmount - discount;

    const increaseQuantity = (item) => {
        const updatedCart = cart.map((cartItem) => cartItem.id === item.id ?
            { ...cartItem, quantity: (cartItem.quantity || 1) + 1 } : cartItem);
        setCart(updatedCart);
    }

    const decreaseQuantity = (item) => {
        if (item.quantity > 1) {
            const updatedCart = cart.map((cartItem) => cartItem.id === item.id ?
                { ...cartItem, quantity: (cartItem.quantity || 1) - 1 } : cartItem);
            setCart(updatedCart)
        }
    }

    return (
        <div className=''>
            <div className=' min-h-screen flex flex-col  items-center bg-gray-500 py-10 '>
                <h1 className='text-4xl text-white mt-2'><span>Shopping bag</span> <LocalGroceryStoreIcon /></h1>

                <div className='mt-6'>
                    {
                        cart.length > 0 ? (
                            cart.map((item) => (
                                <div className='flex justify-around items-center gap-4 mt-2 mb-2 border border-gray-300 h-25 md:w-[600px] bg-white rounded-md cursor-pointer' key={item.id}>
                                    <div className='flex justify-between'>
                                        <img className='h-20 w-20 object-contain' src={item.image} />
                                        <div className='flex flex-col justify-center ml-6'>
                                            <h1>{item.title.slice(0, 20)}...</h1>
                                            <p className='text-green-600'>{item.price}$</p>
                                        </div>
                                    </div>

                                    <div className='flex gap-2 items-center'>
                                        <button onClick={() => increaseQuantity(item)} className='bg-green-300 hover:bg-green-500 py-1 px-2 rounded cursor-pointer'>+</button>
                                        <span className="px-2 font-bold">{item.quantity || 1}</span>
                                        <button onClick={() => decreaseQuantity(item)} className='bg-red-300 hover:bg-red-500 py-1 px-2 rounded cursor-pointer'>-</button>
                                        <DeleteIcon onClick={() => deleteCartItem(item)} className='text-red-600 hover:text-red-800 cursor-pointer' />
                                    </div>

                                </div>
                            ))
                        ) : (
                            <h1 className='text-center text-white'>Your cart is empty <SentimentVeryDissatisfiedIcon className='text-yellow-600' /></h1>
                        )
                    }
                </div>
                {
                    cart.length > 0 ? (
                        <div className='text-white font-Poppins mt-12 mb-8 '>
                            <p className='mb-4'>The total amount is : <span className='text-green-800 text-bold bg-white p-2 rounded'>{totalAmount}$</span></p>
                            <div className='flex gap-2 mb-4 justifu-center items-center'>
                             Discount:
                             <span className='text-yellow-500 '>10% OFF</span>
                             <span className='bg-white p-2 text-green-900 rounded'>{discount}$</span>
                            </div>
                            <p className='mb-4' >Final Amount: <span className='text-blue-600 bg-white p-2 rounded font-bold cursor-pointer hover:bg-green-300'>{finalAmount}$</span></p>
                            <div className='flex mt-8'>
                                <button className='bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded cursor-pointer'>Buy now</button>
                                <Link to='/'><button className='bg-blue-700 hover:bg-blue-600 text-white py-2 px-4 rounded cursor-pointer ml-4'>Continue shopping</button></Link>
                            </div>
                        </div>
                    ) : null
                }


            </div>
        </div>
    )
}

export default Cart