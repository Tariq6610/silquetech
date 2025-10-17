import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import NavLink from './ui/custom/navlink'
import { Button } from './ui/button'
import { Navbar02 } from './ui/shadcn-io/navbar-02'

const Navbar = () => {
  return (
    <>
      <div className="absolute md:top-10 left-0 w-full z-50 font-clash font-medium">
        <div className="relative w-full">
          <Navbar02 className='container mx-auto px-0'/>
        </div>
        {/* <div className="container mx-auto flex justify-between items-center px-[20px] py-4">
          <div className="relative w-[100px] h-[50px] sm:w-[146px] sm:h-[75px]">
            <Image src="/assets/logos/logo.svg" alt="Logo" layout="fill" objectFit="contain" />
          </div>
          <div className="xl:flex hidden gap-14  items-center">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/services">Services</NavLink>
            <NavLink href="/about">About Us</NavLink>
            <NavLink href="/caseStudies">Case Studies</NavLink>
            <NavLink href="/contact">Contact</NavLink>
          </div>
          <Button className="md:w-[185px] hidden h-[45px] text-black bg-white sm:flex justify-center items-center rounded-[39px] md:text-[18px] md:font-semibold">
            Book a Quick Call
          </Button>
        </div> */}
      </div>
    </>
  )
}

export default Navbar