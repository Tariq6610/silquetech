import React from 'react'
import { Button } from '../ui/button'
import ProjectCard from '../ui/custom/projectCard'
import { HoverBorderGradient } from '../ui/hover-border-gradient'
import { Combobox } from '../ui/combobox'

const CaseStudies = () => {
    const caseStudies = [
        {
            imageUrl : '/assets/images/case_study-1.jpeg',
            heading : 'Custom Adu Builder - Property Listing Platform',
            text : 'Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. '
        },
        {
            imageUrl : '/assets/images/case_study-2.png',
            heading : 'Custom Adu Builder - Property Listing Platform',
            text : 'Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. '
        },
        {
            imageUrl : '/assets/images/case_study-3.png',
            heading : 'Custom Adu Builder - Property Listing Platform',
            text : 'Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. '
        },
    ]
    return (
        <>
        <div>
        <h1 className='text-[28px] text-white mx-auto w-fit mt-16 leading-[60px] font-clash font-semibold'>Our Case<span className='text-[#9FD708]'> Studies</span></h1>
        </div>
        <div className='flex justify-between xl:justify-center gap-x-2 text-white 2xl:px-[80px] px-[20px] mx-auto'>
            <div className='xl:flex gap-x-2 hidden'>
            <h4 className='px-4 py-2 rounded-2xl hover:bg-[#3d3b3ba6] bg-[#3d3b3ba6]'>ALL</h4>
            <h4 className='px-4 py-2 rounded-2xl hover:bg-[#2B2929A6]'>UI/UX Designing</h4>
            <h4 className='px-4 py-2 rounded-2xl hover:bg-[#2B2929A6]'>Web Development</h4>
            <h4 className='px-4 py-2 rounded-2xl hover:bg-[#2B2929A6]'>Artificial Intelligence</h4>
            <h4 className='px-4 py-2 rounded-2xl hover:bg-[#2B2929A6]'>E-Commerse Solution</h4>
            <h4 className='px-4 py-2 rounded-2xl hover:bg-[#2B2929A6]'>Graphic Designer</h4>
            </div>
        <div className='block xl:hidden'>
            <Combobox />
        </div>
        <div className='border-l px-4 border-primary/40'>
            <HoverBorderGradient as={'button'}>View All Projects</HoverBorderGradient>
        </div>
        </div>
        <div className='2xl:px-[80px] px-[20px]'>
            <div className='w-full mx-auto bg-[#1E1E1E] mt-[10px] xl:mt-16 py-[60px] rounded-2xl'>
                <div className='container mx-auto xs:px-[40px] flex flex-wrap xl:justify-center justify-around gap-[20px]'>
                    {caseStudies.map((caseStudy, idx)=>(
                        <ProjectCard {...caseStudy} key={idx}/>
                    ))}
                </div>
            </div>
        </div>
        </>
        
    )
}

export default CaseStudies