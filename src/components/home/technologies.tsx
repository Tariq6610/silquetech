// import { h1 } from "motion/react-client";
import Marquee from "react-fast-marquee";
import { FaAws } from "react-icons/fa";


export default function Technologies() {
  return (
    <>
            <div className='flex flex-col items-center justify-center'>
          <div className='w-[900px] flex flex-col items-center text-center mt-8 gap-y-[24px]'>
            <h1 className='text-[28px] text-primary font-clash font-semibold'>Technologies We Work With</h1>
          </div>
          {/* <div className='flex w-full mt-[100px] '>

        </div> */}
        </div>
   <div className="relative my-5 overflow-hidden mx-auto">
  <Marquee loop={0} speed={150} className="opacity-90">
    <div className="flex items-center fade-logos">
      <div className="mx-[50px]"><img className="w-[200px]" src="/assets/images/gemini.svg" alt="gemini" /></div>
      <div className="mx-[50px]"><img className="w-[200px]" src="/assets/images/microsoft.svg" alt="microsoft" /></div>
      <div className="mx-[50px]"><img className="w-[200px]" src="/assets/images/claude.svg" alt="claude" /></div>
      <div className="mx-[50px]"><img className="w-[200px]" src="/assets/images/google_cloud.svg" alt="google_cloud" /></div>
      <div className="mx-[50px]"><FaAws className="text-8xl text-white" /></div>
      <div className="mx-[50px]"><img className="w-[200px]" src="/assets/images/openai.svg" alt="openai" /></div>
      <div className="mx-[50px]"><img className="w-[200px]" src="/assets/images/hugging-face.svg" alt="hugging-face" /></div>
    </div>
  </Marquee>
</div>
    </>

  )
}
