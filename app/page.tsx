
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import UseCases from "@/components/UseCases";
import Gallery from "@/components/Gallery";
import PrivacySection from "@/components/PrivacySection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Features />
      <UseCases />
      <Gallery />
      <PrivacySection />
      <Footer />
    </div>
  );
}
