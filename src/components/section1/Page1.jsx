import React from 'react'

const Page1 = () => {
  return (
    <div className='flex items-center justify-between mx-20'>
      <div className='w-45' >
        <h3 className='font-bold text-3xl py-0 '>Prospective customer segmentation</h3>
        <p className=' text-xs w-50'>Depending on customer satisfaction and access to bankimg products,potential target audience can be divided into three groups</p>
      </div >
      <div className="bg-[url('/image3.jpg')] bg-cover bg-center  h-70 w-33 rounded-4xl">
        <p className='bg-red-200 h-10 w-10 rounded-full mx-4 my-4 text-2xl  px-3 py-1 font-bold'>1</p>
        <p className='h-45 w-33 px-5 py-8 text-xs text-white font-bold'>Prime customers that have access to bank credit and are  satisfied with current product</p>
        <button className='bg-blue-400 mx-5 mb-3 rounded-4xl px-1'>Satisfied  <i className="fa-solid fa-arrow-right-long"></i></button>
      
      </div>

      <div className="bg-[url('/image11.jpg')] bg-cover bg-center h-70 w-33 rounded-4xl">
        <p className='bg-red-200 h-10 w-10 rounded-full mx-4 my-4 text-2xl  px-3 py-1 font-bold'>2</p>
         <p className='h-45 w-33 px-5 py-8 text-xs text-white font-bold'>Prime customers that have access to bank credit and are not  satisfied with current services</p>
        <button className='bg-blue-400 mx-2   rounded-4xl px-1'>Underserved<i className="fa-solid fa-arrow-right-long text-xs"></i></button>
      
      </div>

      <div className="bg-[url('/image2.jpg')] bg-cover bg-center h-70 w-33 rounded-4xl">
        <p className='bg-red-200 h-10 w-10 rounded-full mx-4 my-4 text-2xl  px-3 py-1 font-bold'>3</p>
         <p className='h-45 w-33 px-5 py-8 text-xs text-white font-bold'>Prime customers that have access to bank credit and are not  satisfied with current services</p>
        <button className='bg-yellow-200 mx-2   rounded-4xl px-1 text-sm'>UnderBanked<i className="fa-solid fa-arrow-right-long text-xs"></i></button>
      
      </div>
    </div>
  )
}

export default Page1
