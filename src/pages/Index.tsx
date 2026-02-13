import FloatingHearts from "@/components/FloatingHearts";
import HeroSection from "@/components/HeroSection";
import LoveMessages from "@/components/LoveMessages";
import PhotoGallery from "@/components/PhotoGallery";
import VideoSection from "@/components/VideoSection";
import CountdownSection from "@/components/CountdownSection";
import LoveLetterSection from "@/components/LoveLetterSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden scroll-smooth">
      <FloatingHearts />
      <HeroSection />
      <LoveMessages />
      <PhotoGallery />
      <VideoSection />
      <CountdownSection />
      <LoveLetterSection />
      <FooterSection />
    </div>
  );
};

export default Index;
