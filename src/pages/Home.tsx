import Hero from "@/components/sections/Hero";
import ClientMarquee from "@/components/sections/ClientMarquee";
import Manifesto from "@/components/sections/Manifesto";
import ServicesStack from "@/components/sections/ServicesStack";
import VideoShowcase from "@/components/sections/VideoShowcase";
import Results from "@/components/sections/Results";
import Process from "@/components/sections/Process";
import Industries from "@/components/sections/Industries";
import CTASection from "@/components/sections/CTASection";

const Home = () => (
  <main>
    <Hero />
    <ClientMarquee />
    <Manifesto />
    <ServicesStack />
    <VideoShowcase />
    <Results />
    <Process />
    <Industries />
    <CTASection />
  </main>
);

export default Home;
