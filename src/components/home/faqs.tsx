import React from 'react'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
// import { div } from 'motion/react-client'

const AccordianField = ({heading, text, value}: {heading : string; text : string, value: string} ) => {
  return (
      <AccordionItem className='bg-[#FFFFFF1A] mb-4  rounded-2xl backdrop-blur-[6.6] group' value={value}>
        <div className='group-data-[state=open]:bg-gradient-to-b from-[#9FD708]/20 to-[#1E1E1E] p-4 rounded-2xl'>
        <AccordionTrigger >{heading}</AccordionTrigger>
        <AccordionContent >
          {text}
        </AccordionContent>
        </div>
      </AccordionItem>
  )
}

const Faqs = () => {
const faqs = [
  {
    heading: "What services does SilqueTech provide?",
    text: "We specialize in custom web development, mobile apps, UI/UX design, cloud solutions, and AI-driven products."
  },
  {
    heading: "How long does it take to build a website?",
    text: "Project timelines vary depending on scope, but most websites are delivered within 4–8 weeks."
  },
  {
    heading: "Do you offer ongoing support after launch?",
    text: "Yes, we provide maintenance and support packages to ensure your product runs smoothly."
  },
  {
    heading: "Can you redesign my existing website?",
    text: "Absolutely. We can refresh the design, optimize performance, and add new features while retaining important content."
  },
  {
    heading: "Do you work with startups?",
    text: "Yes, we love working with startups! We provide MVP development, scaling strategies, and technical consultation."
  },
  {
    heading: "What technologies do you use?",
    text: "Our stack includes React, Next.js, Node.js, Python, Django, Vue, TailwindCSS, and various cloud services."
  },
  {
    heading: "Do you offer e-commerce solutions?",
    text: "Yes, we build robust e-commerce platforms with secure payment integrations and scalable architectures."
  },
  {
    heading: "Can you integrate third-party APIs?",
    text: "Definitely. We have experience with Stripe, PayPal, Google APIs, AWS, and many more."
  },
  {
    heading: "Do you provide hosting services?",
    text: "We don&apos;t directly host websites, but we help you set up on cloud providers like AWS, Vercel, and Netlify."
  },
  {
    heading: "Is SEO included in your web development?",
    text: "Yes, we follow SEO best practices in development and can provide advanced SEO strategies on request."
  },
  {
    heading: "What&apos;s your pricing model?",
    text: "We offer fixed-price packages for smaller projects and hourly/dedicated models for ongoing engagements."
  },
  {
    heading: "Do you sign NDAs for projects?",
    text: "Yes, we respect client confidentiality and are happy to sign NDAs before discussing sensitive details."
  },
  {
    heading: "Can you migrate my site to a new platform?",
    text: "Yes, we handle seamless migrations from WordPress, Shopify, or custom platforms to modern frameworks."
  },
  {
    heading: "Do you build mobile apps?",
    text: "Yes, we develop both native and cross-platform apps with React Native and Flutter."
  },
  {
    heading: "How do I get started?",
    text: "Simply reach out through our contact form, and we&apos;ll schedule a free consultation to discuss your project."
  }
]

  return (
    <>
      <div className='p-[72px]'>
        <div className='flex flex-col items-center justify-center'>
          <div className="px-3  py-1 rounded-full font-clash font-medium text-[#9FD708] mx-auto inline-block bg-[#D9D9D940]">FAQS</div>
          <div className='w-[900px] flex flex-col items-center text-center mt-8 gap-y-[24px]'>
            <h1 style={{ wordSpacing: "-3px" }} className='text-[28px] text-primary font-clash font-semibold'>Frequently Asked Questions</h1>
          </div>
          {/* <div className='flex w-full mt-[100px] '>

        </div> */}
        </div>
          <Accordion  type="single" collapsible>
        <div className='flex flex-wrap justify-center gap-x-6 gap-y-4 mt-10 '>
          <div className='container mx-auto w-[62%]'>
              {faqs.slice(0,6).map((faq, idx) => (
                <AccordianField key={idx} value={`item-${idx}`} {...faq}/>
              ))}
          </div>
        </div>
          </Accordion>
      </div>
    </>

  )
}

export default Faqs
