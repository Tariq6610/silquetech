import CaseStudies from "@/components/home/CaseStudies";
import Faqs from "@/components/home/faqs";
import Hero from "@/components/home/hero";
import HomeAbout from "@/components/home/home_about";
import Services from "@/components/home/services";
import TrustedPartners from "@/components/home/technologies";
import Wework from "@/components/home/we-work";
import Testimonials from "@/components/home/testimonials";
import Future from "@/components/home/future";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";


export default function Home() {
  return (
    <>
      <Hero />
      <HomeAbout />
      <Wework />
      <Services /> 
      <CaseStudies />
      <Faqs />
      <TrustedPartners />
      <Testimonials />
      <Future />
    </>
  );
}
