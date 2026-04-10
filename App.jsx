import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Link, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './Home'
import Men from './Men'
import Women from './Women'
import Kids from './Kids'
import Shoes from './Shoes'
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import Cart from './Cart';
import Signup from './Signup'
import Login from './Login'
import ProductDetails from './ProductDetails'
import MenuIcon from '@mui/icons-material/Menu';

function App() {

  const [cart, setCart] = useState(() => {
    const savedData = localStorage.getItem("cart");
    return savedData ? JSON.parse(savedData) : [];
  });
  const [isNavOpen, setIsNavOpen] = useState(false);

  const addToCart = (product) => {
    setCart([...cart, product])
  }

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);





  return (

    <Router>
      <div className='flex justify-around items-center w-full shadow-sm'>
        <Link to='/'><img className='sm:h-15 md:h-40 cursor-pointer' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWlSZNpAYD9ufn3T7v-f9gXGPwRRVNeE9Jtg&s' /></Link>
        <div className='hidden md:flex gap-5 items-center py-12'>
          <div className='ml-22'>
            <nav className=''>
              <ul className=''>
                <li className='flex gap-5 text-2xl font-Oswald font-bold text-gray-800'>
                  <Link to='/'>Home</Link>
                  <Link to='/men'>Men</Link>
                  <Link to='/women'>Women</Link>
                  <Link to='/kids'>Kids</Link>
                  <Link to='/shoes'>Shoes</Link>
                </li>
              </ul>
            </nav>
          </div>

          <div className='ml-12'>
            <div className="w-full max-w-sm min-w-[300px]">
              <div className="relative">
                <input
                  className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md pl-3 pr-28 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
                  placeholder="Search AJIO..."
                />
                <button
                  className="absolute top-1 right-1 flex items-center rounded bg-slate-800 py-1 px-2.5 border border-transparent text-center text-sm text-white transition-all shadow-sm hover:shadow focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none cursor-pointer hover:bg-gray-800"
                  type="button"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 mr-2">
                    <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z" clipRule="evenodd" />
                  </svg>

                  Search
                </button>
              </div>
            </div>
          </div>

          <div className='flex gap-2 items-center'>
            <Link to='/signup'> <button className='bg-gray-800 hover:bg-gray-700 px-3 py-2 text-white rounded cursor-pointer '>Signup</button> </Link>
            <Link to='/login'> <button className='bg-gray-800 hover:bg-gray-700 px-3 py-2 text-white rounded cursor-pointer'>Login</button></Link>
            <div className="relative group">
              <Link to="/cart">
                <div className="relative">
                  <span className="cursor-pointer">
                    <ShoppingBagIcon />
                  </span>

                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                      {cart.length}
                    </span>
                  )}
                </div>
              </Link>

              <div className="absolute right-0 mt-3 w-64 bg-white shadow-lg rounded p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-300 z-50">

                <h1 className="text-center text-gray-600 font-semibold">
                  Your dream bag
                </h1>

                <p className="text-center text-gray-500 mt-2">
                  Filling It Up with your choices!
                </p>

                <hr className="my-3" />

                <p className="text-xs text-center text-gray-400">
                  Free Shipping & Returns | 100% Handpicked | Assured Quality
                </p>

              </div>
            </div>
          </div>
        </div>


        {
          isNavOpen && (
            <div className='flex justify-center items-center cursor-pointer md:hidden'>
              <div className='ml-12'>
                <div className="w-full sm:max-w-sm min-w-[200px]">
                  <div className="relative">
                    <input
                      className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md pl-3 pr-28 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
                      placeholder="Search AJIO..."
                    />
                    <button
                      className="absolute top-1 right-1 flex items-center rounded bg-slate-800 py-1 px-2.5 border border-transparent text-center text-sm text-white transition-all shadow-sm hover:shadow focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none cursor-pointer hover:bg-gray-800"
                      type="button"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 mr-2">
                        <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z" clipRule="evenodd" />
                      </svg>

                      Search
                    </button>
                  </div>
                </div>
              </div>
              <div className='flex flex-col'>
                <div className='ml-2'>
                  <nav className=''>
                    <ul className=''>
                      <li className='flex flex-col  text-2xl font-Oswald font-bold text-gray-800'>
                        <Link to='/'>Home</Link>
                        <Link to='/men'>Men</Link>
                        <Link to='/women'>Women</Link>
                        <Link to='/kids'>Kids</Link>
                        <Link to='/shoes'>Shoes</Link>
                      </li>
                    </ul>
                  </nav>
                </div>

                <div className='flex gap-2 items-center'>
                  <Link to='/signup'> <button className='bg-gray-800 hover:bg-gray-700 px-3 py-2 text-white rounded cursor-pointer '>Signup</button> </Link>
                  <Link to='/login'> <button className='bg-gray-800 hover:bg-gray-700 px-3 py-2 text-white rounded cursor-pointer'>Login</button></Link>
                  <div className="relative group">
                    <Link to="/cart">
                      <div className="relative">
                        <span className="cursor-pointer">
                          <ShoppingBagIcon />
                        </span>

                        {cart.length > 0 && (
                          <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                            {cart.length}
                          </span>
                        )}
                      </div>
                    </Link>

                    <div className="absolute right-0 mt-3 w-64 bg-white shadow-lg rounded p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-300 z-50">

                      <h1 className="text-center text-gray-600 font-semibold">
                        Your dream bag
                      </h1>

                      <p className="text-center text-gray-500 mt-2">
                        Filling It Up with your choices!
                      </p>

                      <hr className="my-3" />

                      <p className="text-xs text-center text-gray-400">
                        Free Shipping & Returns | 100% Handpicked | Assured Quality
                      </p>

                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        }
        <div className='md:hidden cursor-pointer' onClick={() => setIsNavOpen(!isNavOpen)}>
          <MenuIcon />
        </div>

      </div>


      <div className='p-5'>
        <Routes>
          <Route path='/' element={<Home addToCart={addToCart} cart={cart} setCart={setCart} />} />
          <Route path='/product/:id' element={<ProductDetails />} />
          <Route path='/men' element={<Men />} />
          <Route path='/women' element={<Women />} />
          <Route path='/kids' element={<Kids />} />
          <Route path='/shoes' element={<Shoes />} />
          <Route path='/cart' element={<Cart cart={cart} setCart={setCart} />} />
          <Route path='/signup' element={<Signup />}></Route>
          <Route path='/login' element={<Login />}></Route>
        </Routes>
      </div>

    </Router>


  )
}

export default App
