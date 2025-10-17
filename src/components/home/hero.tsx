import React from 'react'
import Image from "next/image";
import { FaArrowUp, FaArrowRight } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { HoverBorderGradient } from '../ui/hover-border-gradient';
import { PlaceholdersInput } from '../ui/custom/input';
const Hero = () => {
  return (
     <div className="h-[1000px] px-[80px] flex justify-center items-center bg-blend-screen font-clash bg-[#9FD7080A]"
      style={{
        backgroundImage: "url('/assets/backgrounds/home-hero.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}>

      <div className='w-[860px] relative  mx-auto text-white h-[790px] flex justify-center items-center  gap-y-[35px] flex-col text-center'>
        <div className='px-4 py-2 rounded-2xl shadow-[inset_0_2px_8px_rgba(255,255,255,0.4)] font-clash font-medium'>Smarter Tech. Greater Results. <span className='text-[#9FD708] cursor-pointer'>Explore Now</span></div>
        <h1
          style={{ wordSpacing: "-3px" }}
          className="tracking-tight lg:leading-[60px] font-clash font-semibold md:text-[40px] lg:text-[60px] text-[30px]"
        >
          <span className="relative inline-block mr-2 text-white">
            <span className="absolute inset-0 -left-6 -right-6 blur-[35px] bg-white/25 rounded-full"></span>
            <span className="relative">Empowering Businesses with</span>
          </span>
          <br />
          <span className="relative inline-block text-[#9fd708] ">
            <span className="absolute inset-0 -left-6 -right-6 blur-2xl bg-[#9fd708]/30 rounded-full"></span>
            <span className="relative">Simplicity • Security • Silque</span>
          </span>
        </h1>

        <p className='lg:w-[750px] sm:w-[500px] w-full text-[18px] font-clash font-normal [text-shadow:_0_0_80px_rgba(159,215,8,1)]'>We design, build, and innovate with technology that transforms businesses. From intuitive UI/UX to AI-powered platforms, SilqueTech helps you grow, adapt, and lead in the digital-first era.</p>
          <div className="flex gap-x-5">
            <HoverBorderGradient  className="cursor-pointer" as={'button'}>Get Started</HoverBorderGradient>
            <div className="flex justify-center items-center gap-2">
              <h4 className="cursor-pointer">Book a Quick Call</h4>
              <FaArrowRight className="cursor-pointer"/>
            </div>
          </div>
        <div className='lg:w-[700px] md:w-[400px]  flex'>
          <div className='w-full flex items-center  text-white h-[70px] z-10 rounded-4xl shadow-[inset_0_2px_8px_rgba(255,255,255,0.2)] bg-[#1E1E1E]'>
          {/* <input className='w-full h-full outline-none border-none placeholder-white' type="text" placeholder='Message...' /> */}
          <PlaceholdersInput className='w-full h-full outline-none border-none placeholder-white'/>
          {/* <button className='bg-[#9fd708] size-[40px] rounded-full flex justify-center items-center text-lg text-black pointer-cursor'><FaArrowUp className=""/></button> */}
          </div>
        </div>
      </div>
    </div>

  )
}

export default Hero