import React from 'react'
import { cn } from '@/lib/utils'
import { FaArrowRight } from 'react-icons/fa'
import { Button } from '../button'
import { CiGlobe } from "react-icons/ci";


const ProjectCard = ({ imageUrl, heading, text }: { imageUrl: string, heading: string, text: string }) => {
    return (
        <div className='group px-[22px] border bg-[#52525385] border-[#9FD7083B] py-[35px] sm:w-[300px] xl:w-[350px] rounded-2xl'
        >
            <div className={cn('w-full xl:h-[270px] h-[200px] flex items-center relative backdrop-blur-[29.8px]',
            )}>
                <div
                    className={`absolute rounded-2xl  inset-0 bg-cover bg-center transition-all duration-700 group-hover:blur-sm`}
                    style={{backgroundImage : `url(${imageUrl})`}}
                ></div>
                <div className="z-20 opacity-0 group-hover:opacity-100 transition-all ease-in-out duration-800 absolute w-full">
                    <div className="flex  w-full mx-auto text-white justify-center items-center gap-2">
                        <h4 className="cursor-pointer">View a Website</h4>
                        <FaArrowRight className="cursor-pointer text-primary" />
                    </div>
                    <div className='w-full flex justify-center mt-2'>
                        <Button className='cursor-pointer'>View Case Study</Button>
                    </div>
                </div>
            </div>
            <div className='xl:pb-[20px] mt-[20px] flex flex-col gap-y-[5px] text-white items-start'>
                <div className='size-1 mb-4'>
                    <CiGlobe className='text-primary text-2xl'/>
                </div>
                <h1 className='text-white font-semibold text-[20px]'>{heading}</h1>
                <p>{text}</p>
            </div>

        </div>
    )
}

export default ProjectCard