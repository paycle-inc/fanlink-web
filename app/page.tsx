import BackgroundSection from "@/components/background";
import Building from "@/components/building";
import ContactUs from "@/components/contact-us";
import Hero from "@/components/hero";
import NextComunitySection from "@/components/next-comunity";
import { SolutionSection } from "@/components/solutions";
import Testimonial from "@/components/testimonial";
import { TogetherSection } from "@/components/together";

export default function Home() {
  return (
     <main className="min-h-screen flex flex-col gap-[80px] md:gap-[120px]">
      <Hero />
      <Building />
      <TogetherSection/>
      <SolutionSection/>
      <BackgroundSection/>
      <Testimonial />
      <NextComunitySection />
      <ContactUs/>
     </main>
  );
}
