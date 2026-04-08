import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import Services from "@/components/Services";
import Brands from "@/components/Brands";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-20 overflow-hidden">
        <Hero />
        <About />
        <Portfolio />
        <Services />
        <Brands />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
