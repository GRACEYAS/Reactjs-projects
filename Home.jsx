import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';


function Home({ addToCart, cart, setCart }) {

  const [products, setProducts] = useState([]);
  const navigate = useNavigate();


  const getProducts = async () => {
    try {
      var fetchedData = await fetch("https://sandbox.mockerito.com/ecommerce/api/products?limit=35");
      var data = await fetchedData.json();
      setProducts(data);
      console.log(data);
    } catch (error) {
      console.log(error)
    }
  }

  const deleteCartItem = (item) => {
    const confirmDelete = window.confirm("Are you sure want to delete this item");

    if (confirmDelete) {
      const updatedCart = cart.filter((cartItem) => (
        cartItem.id !== item.id
      ));
      setCart(updatedCart);
    }
  }


  useEffect(() => {
    getProducts();
  }, []);



  return (
    <div>
      <img className='md:h-120 w-full mb-6 transition duration-500 ease-in hover:scale-105 cursor-pointer' src='https://infashionbusiness.com/admin_assets/images/products/infashion-1687242510.jpg' />

      <div className="overflow-hidden w-full mb-6 cursor-pointer"> <div className="flex gap-5 animate-slide">
        <img className="h-40 " src="https://rukminim1.flixcart.com/fk-p-flap/3240/1580/image/3adc835e40c12275.png?q=60" />
        <img className="h-40" src="https://rukminim1.flixcart.com/fk-p-flap/3240/1580/image/2926790f51fafc9f.jpg?q=60" />
        <img className="h-40" src="https://rukminim1.flixcart.com/fk-p-flap/3240/1580/image/86013fd5ae85efdd.jpg?q=60" />
        <img className="h-40" src="https://rukminim2.flixcart.com/fk-p-flap/3240/2020/image/c8510d6680af36ca.jpg?q=60" />
        <img className="h-40" src="https://rukminim2.flixcart.com/fk-p-flap/3240/1580/image/c83fba569519c8e5.jpg?q=60" />
        <img className="h-40" src="https://rukminim2.flixcart.com/fk-p-flap/3240/2020/image/a918196dac982a0e.jpg?q=60" />
        <img className="h-40" src="https://rukminim2.flixcart.com/fk-p-flap/896/328/image/c3336cf30f31dd74.jpg?q=60" />
        <img className='h-40' src='https://rukminim2.flixcart.com/fk-p-flap/896/558/image/a372a70dcd654032.jpg?q=60' />
        <img className='h-40' src='https://rukminim2.flixcart.com/fk-p-flap/896/438/image/3943a15d2e4f83a5.jpg?q=60' />
        <img className='h-40' src='https://rukminim2.flixcart.com/fk-p-flap/896/438/image/810d9ef5518cf4db.png?q=60' />
        <img className='h-40' src='https://rukminim2.flixcart.com/fk-p-flap/896/438/image/7770207c2f2098e0.jpg?q=60' />
      </div>
      </div>

      <h1 className='flex justify-center items-center font-Trispace text-3xl font-bold text-blue-900 mt-8'>Featured Products</h1>

      <div className='flex flex-wrap justify-center p-4'>
        {
          products.map((item) => (

            <div key={item.id}
              onClick={() => navigate(`product/${item.id}`, { state: item })}
              className='flex flex-col bg-gray-50 gap-2 border border-blue-200 p-3 m-2 w-64 rounded cursor-pointer transition duration-300 ease-in hover:scale-105'>
              <img className='h-40 object-contain font-Josefin Sans transition duration-300 ease-in hover:scale-105' src={item.image} />
              <h1 className='text-bold text-black'>{item.title}</h1>
              <p className='text-gray-400 flex-grow'>{item.description.slice(0, 40)}...</p>
              <div className='flex justify-between items-center'>
                <span className='text-green-700 text-bold text-xl transition duration-300 ease-in hover:scale-105'>{item.price}$</span>
                {
                  cart.some(cartItem => cartItem.id === item.id) ? (
                    <button onClick={(e) => {
                      e.stopPropagation()
                      deleteCartItem(item)
                    }}
                      className='bg-red-500 text-sm px-2 py-2 rounded hover:bg-red-700 cursor-pointer'>Remove from cart</button>
                  ) :
                    (
                      <button onClick={(e) => {
                        e.stopPropagation()
                        addToCart(item)
                      }}
                        className='bg-yellow-500 px-2 py-2 rounded hover:bg-yellow-400 cursor-pointer'>Add to cart</button>
                    )
                }

              </div>
            </div>
          ))
        }
      </div>

      <footer className="bg-gray-50 w-full p-4 text-gray-700 shadow-sm  mt-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h4 className="text-lg font-bold mb-4">YourApp</h4>
              <p>YourApp is the all-in-one solution for productivity and team collaboration.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-blue-900">Features</a></li>
                <li><a href="#" className="hover:text-blue-900">Pricing</a></li>
                <li><a href="#" className="hover:text-blue-900">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Contact Us</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-blue-900">support@yourapp.com</a></li>
                <li><a href="#" className="hover:text-blue-900">+1-555-123-4567</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-blue-800"><i className="fab fa-facebook fa-lg"></i></a>
                <a href="#" className="hover:text-blue-400"><i className="fab fa-twitter fa-lg"></i></a>
                <a href="#" className="hover:text-pink-600"><i className="fab fa-instagram fa-lg"></i></a>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <p>© 2026 YourApp. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home