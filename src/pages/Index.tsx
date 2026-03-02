import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import AnnouncementTicker from "@/components/AnnouncementTicker";
import WelcomeSection from "@/components/WelcomeSection";
import ExecutiveSecretarySection from "@/components/ExecutiveSecretarySection";
import QuickLinksSection from "@/components/QuickLinksSection";
import EventsGallerySection from "@/components/EventsGallerySection";
import NewsSection from "@/components/NewsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />
      <Header />
      <main className="flex-1">
        <HeroCarousel />
        <AnnouncementTicker />
        <WelcomeSection />
        <ExecutiveSecretarySection />
        <QuickLinksSection />
        <EventsGallerySection />
        <NewsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
