import About from "../components/sections/About";
import CallToAction from "../components/sections/CallToAction";
import Contact from "../components/sections/Contact";
import Faq from "../components/sections/Faq";
import Features from "../components/sections/Features";
import Hero from "../components/sections/Hero";
import Process from "../components/sections/Process";
import Stats from "../components/sections/Stats";
import TechMarquee from "../components/sections/TechMarquee";
import Testimonials from "../components/sections/Testimonials";
import Work from "../components/sections/Work";
import JsonLd from "../components/seo/JsonLd";
import { faqs } from "../data/faqs";

export default function HomePage() {
  return (
    <>
      <JsonLd faqs={faqs} />
      <Hero />
      <TechMarquee />
      <Stats />
      <Features />
      <Process />
      <Work />
      <Testimonials />
      <About />
      <Faq />
      <CallToAction />
      <Contact />
    </>
  );
}
