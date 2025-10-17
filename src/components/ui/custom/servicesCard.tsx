import React from 'react'
import Image from 'next/image'
import { Button } from '../button'
import { HoverBorderGradient } from '../hover-border-gradient'


const ServicesCard = ({ imageUrl, heading, text }: { imageUrl: string, heading: string, text: string }) => {
    return (
        <div className='group px-[22px] border-2 bg-black border-[#282828] pt-[35px] xl:w-[435px] sm:w-[300px]  rounded-2xl
            transition-all duration-300 ease-out
            hover:scale-[1.05]
            hover:bg-[rgba(0,0,0,0.16)]
            hover:backdrop-blur-[29.8px]
            hover:shadow-[inset_-1px_-1px_5px_rgba(0,0,0,0.25),inset_1px_-1px_5px_-1px_rgba(0,0,0,0.25),0px_0px_15px_2px_rgba(0,0,0,0.3)]'
        >
            <div className='w-full xl:h-[270px] h-[200px] rounded-2xl backdrop-blur-[29.8px]
                    transition-all duration-300
                    shadow-[inset_-2px_-1px_7.3px_rgba(103,102,102,0.25),inset_3px_-1px_7.6px_-3px_rgba(103,102,102,0.25)]
                    group-hover:shadow-[inset_-2px_-1px_7.3px_rgba(103,102,102,0.25),inset_3px_-1px_7.6px_-3px_rgba(103,102,102,0.25),10px_0px_30px_5px_rgba(103,102,102,0.35)]'
                style={{
                    backgroundImage: `url(${imageUrl})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat"
                }}>
            </div>
            <div className='xl:pb-[45px] pb-[20px] mt-[20px] flex flex-col gap-y-[10px] xl:gap-y-[20px] text-white items-start'>
                <h1 className='text-primary font-semibold text-[20px] xl:text-[24px]'>{heading}</h1>
                <p>{text}</p>
                <HoverBorderGradient as={'button'} className=''>Learn More</HoverBorderGradient>
            </div>
        </div>
    )
}

export default ServicesCard