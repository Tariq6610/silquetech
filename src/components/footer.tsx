import React from 'react'
import Image from 'next/image'
import { CiLocationOn } from "react-icons/ci";
import { FiPhone } from "react-icons/fi";
import { CiMail } from "react-icons/ci";

const Footer = () => {
    return (
       <div className='px-[72px] relative text-white h-[900px] container mx-auto overflow-hidden font-clash py-[32px] mt-[85px]'>
            {/* name - bottom layer */}
            <div className='px-[72px] mx-auto bg-black bottom-0 left-0 -z-20 absolute flex justify-center'>
                <h1 className='text-[clamp(50px,_-34.1px_+_22.73vw,315px)] text-primary/20 font-clash font-medium'>Silquetech</h1>
                <div className='w-full h-full top-0 left-0 absolute bg-gradient-to-b from-black via-black/80 to-transparent'></div>
            </div>
            
            {/* gradient layer - middle layer */}
            <div className="absolute opacity-60 inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_at_center,rgba(159,215,8,0.09)_0%,rgba(159,215,8,0.10)_0%,rgba(159,215,8,0.05)_35%,transparent_55%)]"></div>
            
            {/* content - top layer */}
            <div className='relative z-20 w-[150px] h-[75px]'>
                <Image src='/assets/logos/logo.svg' alt='Logo' layout='fill' objectFit='contain' />
            </div>
            <div className='flex mt-[34px] z-20 justify-between flex-wrap relative'>
                <div className='w-[373px]'>
                    <p>Discover limitless possibilities with SilqueTech your premier destination for cutting-edge technology solutions.</p>
                    <h4 className='mt-[34px] font-semibold'>Follow Us on :</h4>
                    <div className='flex gap-x-[5px] mt-2'>
                        <div className='size-6 rounded-full'
                            style={{ background: 'url("/assets/logos/fb.png") no-repeat center/cover' }}></div>
                        <div
                            className='size-6 rounded-full'
                            style={{ background: 'url("/assets/logos/insta.jpeg") no-repeat center/cover' }}></div>
                        <div className='size-6 rounded-full'
                            style={{ background: 'url("/assets/logos/linkdin.png") no-repeat center/cover' }}></div>
                        <div className='size-6 bg-red-300 rounded-full'
                            style={{ background: 'url("/assets/logos/twitter.png") no-repeat center/cover' }}></div>
                    </div>
                    <div className='bg-[#9FD7081C] rounded-2xl w-fit px-2 mt-8 flex gap-x-2 items-center'>
                        <div className='size-4 bg-[#43E20A] rounded-full border-3 border-[#152d0d]'></div>
                        <h5 className='text-primary px-2 py-1'>All systems online</h5>
                    </div>
                    <p className='font-medium text-[#6A6565] mt-[15px]'>© SilqueTech, Inc 2022. All Rights Reserved.</p>
                </div>
                <div>
                    <h4 className='font-semibold mb-2'>Pages</h4>
                    <h5 className='text-[#9A9A9A] mt-3'>Home</h5>
                    <h5 className='text-[#9A9A9A] mt-3'>Services</h5>
                    <h5 className='text-[#9A9A9A] mt-3'>Case Studies</h5>
                    <h5 className='text-[#9A9A9A] mt-3'>Contact</h5>
                </div>
                <div>
                    <h4 className='font-semibold mb-2'>Legal</h4>
                    <h5 className='text-[#9A9A9A] mt-3'>Privacy Policy</h5>
                    <h5 className='text-[#9A9A9A] mt-3'>Terms of Services</h5>
                    <h5 className='text-[#9A9A9A] mt-3'>About Us</h5>
                </div>
                <div>
                    <h4 className='font-semibold mb-2'>Contact Us</h4>
                    <div className='flex items-center gap-2 text-[#9A9A9A] mt-3'>
                        <CiLocationOn />
                        <h5 className='w-[300px]'>Suite 3681 Unit 3A 34-35 Hatton Garden Holborn London EC1N 8DX ,UK</h5>
                    </div>
                    <div className='flex items-center gap-2 text-[#9A9A9A] mt-3'>
                        <FiPhone />
                        <h5>+44 7465 871 650</h5>
                    </div>
                    <div className='flex items-center gap-2 text-[#9A9A9A] mt-3'>
                        <CiMail />
                        <h5>hello@silquetech.com</h5>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer