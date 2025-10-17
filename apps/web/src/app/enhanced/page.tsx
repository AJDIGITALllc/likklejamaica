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
      
      <main>
        <div className="bg-black text-white py-6 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center">
            Fresh in your area
          </h2>
        </div>
        
        <div style={{ padding: "0 16px" }}>
          <SocialFeedCarousel />
        </div>
        
        <div style={{ paddingTop: "32px" }}>
          <TopMerchants />
        </div>
        
        <ChatbotBubble />
      </main>
      
      <Footer />
    </div>
  );
}
