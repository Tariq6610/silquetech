import React from 'react'
import { FaArrowRight } from 'react-icons/fa'
import { Button } from '../ui/button'
import { HoverBorderGradient } from '../ui/hover-border-gradient'

const Future = () => {
    return (
        <div className='container rounded-2xl font-clash flex justify-center items-center mx-auto bg-cover bg-center bg-no-repeat h-[436px]'
            style={{ backgroundImage: "url('/assets/backgrounds/future.png')", }}
        >
            <div className='flex flex-col items-center'>
                <h1 className='text-primary text-[58px] font-semibold text-center'>Ready to build the future?</h1>
                <p className='text-center text-white'>Join the next generation of innovative businesses</p>
                <p className='text-center text-white'>Get started with SilqueTech&apos;s Digital Solutions today.</p>
          <div className="flex gap-x-5 items-center justify-center mt-5">
            <HoverBorderGradient as={'button'} className="cursor-pointer">Get Started</HoverBorderGradient>
            <div className="flex justify-center items-center gap-2">
              <h4 className="cursor-pointer text-white">Book a Quick Call</h4>
              <FaArrowRight className="cursor-pointer text-primary"/>
            </div>
          </div>
            </div>
        </div>
    )
}

export default Future