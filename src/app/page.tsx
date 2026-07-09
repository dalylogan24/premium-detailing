import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Experience from "@/components/hero/Experience";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import BeforeAfter from "@/components/sections/BeforeAfter";
import Packages from "@/components/sections/Packages";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import FAQ from "@/components/sections/FAQ";
import Booking from "@/components/sections/Booking";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="relative bg-obsidian-1">
        <Experience />
        <About />
        <Services />
        <BeforeAfter />
        <Packages />
        <Testimonials />
        <Gallery />
        <FAQ />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
