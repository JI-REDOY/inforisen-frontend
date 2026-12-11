import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import Services from "@/components/sections/Services";
import HowItWorks from "@/components/sections/HowItWorks";
import PaymentMethods from "@/components/sections/PaymentMethods";
import WhoCanBenefit from "@/components/sections/WhoCanBenefit";
import EarnMoney from "@/components/sections/EarnMoney";
import PanelFeatures from "@/components/sections/PanelFeatures";
import Advantages from "@/components/sections/Advantages";
import BestSMM from "@/components/sections/BestSMM";
import TrustedBy from "@/components/sections/TrustedBy";
import Testimonials from "@/components/sections/Testimonials";
import Countries from "@/components/sections/Countries";
import Story from "@/components/sections/Story";
import FAQ from "@/components/sections/FAQ";
import Blog from "@/components/sections/Blog";
import Newsletter from "@/components/sections/Newsletter";

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#050403] text-white">
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <Services />
        <HowItWorks />
        <PaymentMethods />
        <WhoCanBenefit />
        <EarnMoney />
        <PanelFeatures />
        <Advantages />
        <BestSMM />
        <TrustedBy />
        <Testimonials />
        <Countries />
        <Story />
        <FAQ />
        <Blog />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
