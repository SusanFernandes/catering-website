import Navbar from "@/components/Navbar";
import HeroSlideshow from "@/components/HeroSlideshow";
import About from "@/components/About";
import Services from "@/components/Services";
import MenuExplorer from "@/components/MenuExplorer";
import Planner from "@/components/Planner";
import Gallery from "@/components/Gallery";
import Videos from "@/components/Videos";
import EventManagement from "@/components/EventManagement";
import Process from "@/components/Process";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSlideshow />
        <About />
        <Services />
        <MenuExplorer />
        <Planner />
        <Gallery />
        <Videos />
        <EventManagement />
        <Process />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
