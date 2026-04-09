import React from 'react'

function Women() {
  return (
    <div>
      <div className=''>
        <img className='transform transition duration-400 ease-in hover:scale-105 cursor-pointer w-full md:h-150' src='https://i.pinimg.com/originals/24/c7/b6/24c7b6bc82dec49ffce7f23a0822109f.png' />
        <h1 className='flex items-center justify-center text-bold text-4xl mt-4 text-Poppins text-pink-400'>Let yourwardrobe catch the sunshine</h1>
        <img className='mt-4 cursor-pointer md:h-150 w-full' src='https://rukminim2.flixcart.com/fk-p-flap/3240/1580/image/1d6ea73f4d2505ec.jpg?q=60' />
        <img className='mt-4 cursor-pointer md:h-150 w-full' src='https://rukminim2.flixcart.com/fk-p-flap/896/328/image/03e1f174f413bbf9.jpg?q=60'/>
        <h1 className='text-center text-Trispace text-4xl text-purple-900 mt-4'>Top Brands</h1>
        <div className='flex justify-center items-center gap-4 mt-4 '>
          <div className='w-[300px] h-auto bg-cyan-100 rounded-lg border border-gray-300 transition duration-400 ease-in hover:scale-105 cursor-pointer'>
            <img src='https://rukminim2.flixcart.com/fk-p-flap/700/1060/image/e16af87c648dc3bc.jpg?q=60 ' />
          </div>
          <div className='w-[300px] h-auto bg-cyan-100 rounded-lg border border-gray-300 transition duration-400 ease-in hover:scale-105 cursor-pointer'>
            <img src='https://rukminim2.flixcart.com/fk-p-flap/700/1060/image/d8b47ac7ca71be48.jpg?q=60' />
          </div>
          <div className='w-[300px] h-auto  rounded-lg border border-gray-300 transition duration-400 ease-in hover:scale-105 cursor-pointer'>
            <img className='bg-black' src='https://rukminim2.flixcart.com/fk-p-flap/700/1060/image/ab0829a12a857950.jpg?q=60' />
          </div>
           <div className='w-[300px] h-auto  rounded-lg border border-gray-300 transition duration-400 ease-in hover:scale-105 cursor-pointer'>
            <img className='bg-black' src='https://rukminim2.flixcart.com/fk-p-flap/700/1060/image/d9553de42d45901f.jpg?q=60' />
          </div>
           <div className='w-[300px] h-auto  rounded-lg border border-gray-300 transition duration-400 ease-in hover:scale-105 cursor-pointer'>
            <img className='bg-black' src='https://rukminim2.flixcart.com/fk-p-flap/700/1060/image/41434e167c7488dc.jpg?q=60' />
          </div>
        </div>

      </div>
      <img className='mt-12' src='https://rukminim2.flixcart.com/fk-p-flap/3140/700/image/ac4d46e4d54b6bb0.jpg?q=60' />

      <div className="mt-12">
        <footer className="bg-neutral-primary-soft bg-gray-50 w-full">
          <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">

            <div className="flex flex-col md:flex-row md:justify-between gap-8">

              <div>
                <a href="https://www.ajio.com/" className="flex items-center">
                  <img
                    className="h-20 bg-gray-100"
                    src="data:image/png;base64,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"
                  />
                </a>
              </div>

              <div className="flex flex-wrap gap-8 sm:gap-12">

                <div className="min-w-[120px]">
                  <h2 className="mb-6 text-sm font-semibold text-heading uppercase">Resources</h2>
                  <ul className="text-body font-medium space-y-4">
                    <li><a href="#" className="hover:underline">Contact</a></li>
                    <li><a href="#" className="hover:underline">About</a></li>
                  </ul>
                </div>

                <div className="min-w-[120px]">
                  <h2 className="mb-6 text-sm font-semibold text-heading uppercase">Follow us</h2>
                  <ul className="text-body font-medium space-y-4">
                    <li><a href="#" className="hover:underline">Showroom</a></li>
                    <li><a href="#" className="hover:underline">New</a></li>
                  </ul>
                </div>

                <div className="min-w-[120px]">
                  <h2 className="mb-6 text-sm font-semibold text-heading uppercase">Legal</h2>
                  <ul className="text-body font-medium space-y-4">
                    <li><a href="#" className="hover:underline">Privacy Policy</a></li>
                    <li><a href="#" className="hover:underline">Terms & Conditions</a></li>
                  </ul>
                </div>

              </div>
            </div>

            <hr className="my-6 border-default lg:my-8" />

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-sm text-body text-center">
                © 2026 AJIO™. All Rights Reserved.
              </span>

              <div className="flex gap-5">

              </div>
            </div>

          </div>
        </footer>
      </div>


    </div>
  )
}

export default Women