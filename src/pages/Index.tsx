import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Hero from "@/components/landing/Hero";
import Philosophy from "@/components/landing/Philosophy";
import Collections from "@/components/landing/Collections";
import WhyDifferent from "@/components/landing/WhyDifferent";
import Comparison from "@/components/landing/Comparison";
import HowToChoose from "@/components/landing/HowToChoose";
import Testimonials from "@/components/landing/Testimonials";
import TrustMetrics from "@/components/landing/TrustMetrics";
import HowItWorks from "@/components/landing/HowItWorks";
import FAQ from "@/components/landing/FAQ";
import FinalCTA from "@/components/landing/FinalCTA";

const Index = () => (
  <>
    <SEO
      title="Proudly Sanatan — Premium Corporate Gifting Rooted in Indian Heritage"
      description="Design meaningful corporate gifting experiences rooted in Indian heritage. Premium welcome kits, event gifts, and VIP hampers for modern teams."
      path="/"
    />
    <Navbar />
    <main>
      <Hero />
      <TrustMetrics />
      <Philosophy />
      <Collections />
      <HowToChoose />
      <Comparison />
      <WhyDifferent />
      <Testimonials />
      <HowItWorks />
      <FAQ />
      <FinalCTA />
    </main>
    <Footer />
  </>
);

export default Index;
