import { DemoGallery } from "@/components/landing/DemoGallery";
import { Faq } from "@/components/landing/Faq";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { PartnerCta } from "@/components/landing/PartnerCta";
import { Pricing } from "@/components/landing/Pricing";
import { WhyGod } from "@/components/landing/WhyGod";

export default function LandingPage() {
  return (
    <main>
      <HeroSection />
      <HowItWorks />
      <DemoGallery />
      <WhyGod />
      <Pricing />
      <Faq />
      <PartnerCta />
      <LandingFooter />
    </main>
  );
}
