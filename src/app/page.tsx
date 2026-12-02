import { BookingSection } from "@/components/BookingSection";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { KasfadStandard } from "@/components/KasfadStandard";
import { Navbar } from "@/components/Navbar";
import { PriceCalculator } from "@/components/PriceCalculator";
import { Pricing } from "@/components/Pricing";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { WhatsAppLauncher } from "@/components/WhatsAppLauncher";
import { WhyKasfad } from "@/components/WhyKasfad";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <WhyKasfad />
        <KasfadStandard />
        <Pricing />
        <Testimonials />
        <Faq />
        <BookingSection />
      </main>
      <Footer />
      <PriceCalculator />
      <WhatsAppFab />
      <WhatsAppLauncher />
    </>
  );
}
