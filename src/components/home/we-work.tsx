import React from 'react'
import Image from 'next/image'

const Card = ({iconUrl, heading, text, idx} : {iconUrl:string, heading:string, text:string, idx:number}) => {
    return(
        <div className='w-[300px] px-[25px]
         bg-[#2E2D2D78] hover:bg-[#2E2D2D] border h-[350px] rounded-2xl border-[#9FD70830] text-white flex py-8'>
            <div className='flex flex-col gap-y-[8px]'>
            <div className='w-[30px] h-[30px] bg-center bg-cover'
            style={{
                backgroundImage :`url(${iconUrl})`
            }}>
            </div>
            <h4 className='font-medium'>step {idx}</h4>
            <h1 className='text-primary font-semibold'>{heading}</h1>
            <p>{text}</p>
            </div>
        </div>
    )
}

const Wework = () => {
   const workflow = [
    {   
        iconUrl : '/assets/icons/discover.png',
        heading : "Discover",
        text : "We begin by understanding your business needs, challenges, and goals. Through research and consultation, we uncover opportunities where technology can create the most impact."
    },
    {
        iconUrl : '/assets/icons/design.png',
        heading : "Design",
        text : "Our experts craft tailored strategies and intuitive designs that align with your brand identity, ensuring a seamless user experience and a strong foundation for development.."
    },
    {
        iconUrl : '/assets/icons/develop.png',
        heading : "Develop",
        text : "Using modern technologies and best practices, we build scalable, high-performing solutions. From AI-driven systems to web and mobile apps, we turn ideas into functional products."
    },
    {
        iconUrl : '/assets/icons/deliver.png',
        heading : "Deliver & Support",
        text : "Once deployed, we provide ongoing support, monitoring, and improvementsensuring your solution stays secure, up-to-date, and continues to deliver long-term value."
    },
   ]
  return (
    <>
    <h1 className='font-clash font-semibold text-primary text-center text-[28px] mt-[60px]'>How We Work</h1>
    <h2 className='font-clash text-white text-center'>Streamlined Workflow For Success</h2>
    <div className='flex flex-wrap gap-4 font-clash justify-center container mx-auto mt-8'>
        {workflow.map((card, idx)=>(
            <Card {...card} key={idx} idx={idx}/>
        ))}

    </div>
    </>
  )
}

export default Wework