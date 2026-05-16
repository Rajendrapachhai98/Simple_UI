import React from 'react'
import Navbar from './Navbar'
import Page1 from './Page1'
import Arrow from './Arrow'

const Section1 = () => {
  return (
    <div className='h-screen w-full bg-blue-200 py-20 '>
        <div className='h-120 w-200 bg-white mx-90 my-20 rounded-2xl'>
            <Navbar />
            <Page1 />
            <Arrow/>
        </div>
        
      
    </div>
  )
}

export default Section1
