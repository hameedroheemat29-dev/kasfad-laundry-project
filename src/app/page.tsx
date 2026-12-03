import { Contact } from "@/components/Contact";
import { Destinations } from "@/components/Destinations";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Packages } from "@/components/Packages";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { Testimonials } from "@/components/Testimonials";
import { WhatsAppFab } from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Destinations />
        <Packages />
        <Testimonials />
        <Contact />
        <Faq />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
