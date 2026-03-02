import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import WelcomeSection from "@/components/WelcomeSection";
import ExecutiveSecretarySection from "@/components/ExecutiveSecretarySection";
import QuickLinksSection from "@/components/QuickLinksSection";
import CertificationSection from "@/components/CertificationSection";
import UpcomingEventsSection from "@/components/UpcomingEventsSection";
import GallerySection from "@/components/GallerySection";
import NewsSection from "@/components/NewsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />
      <Header />
      <main className="flex-1">
        <HeroCarousel />
        <WelcomeSection />
        <ExecutiveSecretarySection />
        <QuickLinksSection />
        <CertificationSection />
        <UpcomingEventsSection />
        <GallerySection />
        <NewsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
