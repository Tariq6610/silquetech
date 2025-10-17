import React from 'react'
import { SiTicktick } from "react-icons/si";
import { Button } from '../ui/button';
import { HoverBorderGradient } from '../ui/hover-border-gradient';

const HomeAbout = () => {
  return (
    <>
      <div className='2xl:px-[80px] px-[20px] mt-16'>
        <div className='bg-[#2B2929A6] h-full py-[77px] px-[20px] bg-blend-multiply rounded-3xl text-white w-full'
          style={{
            backgroundImage: "url('/assets/backgrounds/home-about.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat"
          }}>
            <div className='container mx-auto'>
            <div className="px-3  py-1 rounded-full font-clash font-medium text-[#9FD708] mx-auto inline-block bg-[#D9D9D940]">About Us</div>
            </div>
          <div className='container mx-auto flex flex-col items-center justify-center'>
            <div className='flex w-full'>
              <div className='w-full lg:flex justify-center lg:justify-between font-clash'>

                <div className='lg:w-[53%]'>
                  <div className='flex  flex-col mt-8 gap-y-[16px]'>
                    <h1 style={{ wordSpacing: "-3px" }} className='text-[28px] lg:w-[500px] tracking-tight leading-[30px] font-clash font-semibold'>Driving Digital Transformation Through <span className='text-[#9FD708] '>Innovation and Technology</span></h1>
                    <p className='xl:w-[592px] font-clash font-medium'>At SilqueTech, we don&apos;t just build solutions we craft experiences and strategies that empower businesses to thrive in a digital-first world.</p>
                  </div>
                  <h1 style={{ wordSpacing: "-3px" }} className='text-[24px] my-[16px] tracking-wide font-clash font-semibold text-primary'>Who We Are</h1>
                  <p className='xl:w-[592px] font-clash font-neutral'>SilqueTech is a digital solutions provider with a mission to turn bold ideas into measurable impact. We bring together design, technology, and innovation to create solutions that not only look good  but perform even better. Our team of designers, developers, and AI specialists collaborate with clients to craft scalable solutions that drive growth, efficiency, and digital transformation.</p>
                  <div className='grid grid-cols-1 md:grid-cols-2 font-medium  lg:w-[500px] mt-4'>
                    <div className='flex items-center gap-x-2'>
                      <SiTicktick className='text-[#9FD708]' />
                      <p>Innovation with purpose</p>
                    </div>
                    <div className=' flex items-center gap-x-2'>
                      <SiTicktick className='text-[#9FD708]' />
                      <p>Transparent collaboration</p>
                    </div>
                    <div className=' flex items-center gap-x-2'>
                      <SiTicktick className='text-[#9FD708]' />
                      <p>Growth-focused outcomes</p>
                    </div>
                    <div className=' flex items-center gap-x-2'>
                      <SiTicktick className='text-[#9FD708]' />
                      <p>Future-ready solutions</p>
                    </div>
                  </div>
                  <HoverBorderGradient containerClassName='mt-[16px] mb-[24px]' as={'button'}>Learn More</HoverBorderGradient>
                </div>
                <div className='lg:w-[43%] h-[300px] md:h-[450px]'>

                  {/* Right side */}
                  <div
                    style={{
                      backgroundImage: "url('/assets/images/home_about.png')",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      backgroundRepeat: "no-repeat",
                      backgroundOrigin: "border-box",
                      backgroundClip: "border-box",
                      boxSizing: "border-box",
                    }}
                    className=' outline-[20px] outline-[#2B2929A6] border-b-primary w-full h-full z-10 bg-no-repeat bg-cover lg:rounded rounded-2xl'></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default HomeAbout


