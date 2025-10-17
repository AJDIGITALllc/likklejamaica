import HeroAutoFade from "@/components/HeroAutoFade";
import LogoMarquee from "@/components/LogoMarquee";
import CategoryChips from "@/components/CategoryChips";
import FeaturedDeals from "@/components/FeaturedDeals";
import SocialFeedCarousel from "@/components/SocialFeedCarousel";
import ChatbotBubble from "@/components/ChatbotBubble";
import IconBar from "@/components/IconBar";
import TopMerchants from "@/components/TopMerchants";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";

export default function EnhancedHome() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <HeroAutoFade />
      
      <LogoMarquee />
      
      <CategoryChips />
      
      <FeaturedDeals />
      
      <main style={{ padding: "0 16px" }}>
        <div style={{ height: 24 }} />
        
        <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: "var(--irie-deep)" }}>
          Fresh in your area
        </h2>
        <SocialFeedCarousel />
        
        <div style={{ height: 32 }} />
        
        <TopMerchants />
        
        <ChatbotBubble />
      </main>
      
      <Footer />
    </div>
  );
}
