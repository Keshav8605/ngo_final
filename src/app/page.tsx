import Hero from "@/components/home/Hero";
import ImpactStats from "@/components/home/ImpactStats";
import About from "@/components/home/About";
import Programs from "@/components/home/Programs";
import VoicesCarousel from "@/components/home/VoiceCarousel";
import Gallery from "@/components/home/Gallery";
import Events from "@/components/home/Events";
import Team from "@/components/home/Team";
import Contact from "@/components/home/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ImpactStats />
      <About />
      <Programs />
      <VoicesCarousel />
      <Gallery />
      <Events />
      <Team />
      <Contact />
    </>
  );
}