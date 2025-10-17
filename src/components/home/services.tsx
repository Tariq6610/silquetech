import React from 'react'
import { Button } from '../ui/button'
import ServicesCard from '../ui/custom/servicesCard'
import { HoverBorderGradient } from '../ui/hover-border-gradient'

const Services = () => {
    const services = [
        {
            imageUrl : '/assets/images/web-dev.png',
            heading : 'UI UX Designing',
            text : 'Build a digital presence that&apos;s fast, scalable, and future-ready. At SilqueTech, we design and develop websites that don&apos;t just look stunning but also perform flawlessly. '
        },
        {
            imageUrl : '/assets/images/web-dev.png',
            heading : 'Web Development',
            text : 'Build a digital presence that&apos;s fast, scalable, and future-ready. At SilqueTech, we design and develop websites that don&apos;t just look stunning but also perform flawlessly.  '
        },
        {
            imageUrl : '/assets/images/web-dev.png',
            heading : 'SMM Marketing',
            text : 'Build a digital presence that&apos;s fast, scalable, and future-ready. At SilqueTech, we design and develop websites that don&apos;t just look stunning but also perform flawlessly. '
        },
    ]
  return (
    <div className='2xl:px-[80px] px-[20px] mx-auto'>
    <div className='w-full mx-auto bg-[#1E1E1E] mt-16 py-[60px] rounded-2xl'>
         <div className="px-3  py-1 rounded-4xl font-clash font-medium text-[#9FD708] mx-auto w-fit bg-[#D9D9D940]">Our Services</div>
        <div className='flex flex-col items-center text-center mt-8 gap-y-[24px]'>
        <h1 className='xl:text-[28px] text-[24px] xl:w-[550px] md:w-[450px] sm:w-[350px] text-white leading-[35px] font-clash font-semibold'>Driving Business Success with <span className='text-[#9FD708] '>Technology That Inspires Change</span></h1>
        <p className='xl:w-[592px] md:w-[500px] sm:w-[400px] font-clash text-white font-medium'>At SilqueTech, we provide a comprehensive suite of technology services designed to help businesses thrive in the digital era. From UI/UX design and web development to full-stack engineering and AI-powered solutions.</p>
        <HoverBorderGradient as={'button'}>See More Services</HoverBorderGradient>
        </div>
        <div className='flex flex-wrap mt-16 gap-2 xs:px-[40px] p-[10px] justify-center container mx-auto'>
            {services.map((service, idx) =>(
                <ServicesCard {...service} key={idx}/> 
            ))}
        </div>
    </div>
    </div>
  )
}

export default Services