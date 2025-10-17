import HeroCarousel from "@/components/HeroCarousel";
import PartnerLogoMarquee from "@/components/PartnerLogoMarquee";
import SocialFeedCarousel from "@/components/SocialFeedCarousel";
import ChatbotBubble from "@/components/ChatbotBubble";
import IconBar from "@/components/IconBar";
import Navigation from "@/components/Navigation";

export default function EnhancedHome() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main style={{ padding: "16px 16px 80px" }}>
        <HeroCarousel />
        <div style={{ height: 18 }} />
        <IconBar />
        <div style={{ height: 12 }} />
        <PartnerLogoMarquee />
        <div style={{ height: 12 }} />
        <h2 style={{ fontSize: 22, color: "var(--irie-deep)" }}>Fresh in your area</h2>
        <SocialFeedCarousel />
        <ChatbotBubble />
      </main>
    </div>
  );
}
