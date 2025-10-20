"use client";

import { useEffect, useState } from "react";
import CreatorFeed, { FeedItem } from "@/components/CreatorFeed";
import CarouselDesktop from "@/components/CarouselDesktop";

// Mock seed data with hero images
const mockFeedItems: FeedItem[] = [
  {
    id: "1",
    mediaPath: "/hero/patties.png",
    mediaType: "image",
    caption: "Authentic Jamaican beef patty - flaky crust, spicy filling 🔥",
    merchantName: "Golden Krust",
    ctaUrl: "/deals",
    tags: ["patty", "jamaican", "food"],
    createdAt: Date.now() - 86400000,
  },
  {
    id: "2",
    mediaPath: "/hero/festival.png",
    mediaType: "image",
    caption: "Reggae Festival VIP Pass - experience authentic culture",
    merchantName: "Reggae Month",
    ctaUrl: "/deals",
    tags: ["festival", "reggae", "events"],
    createdAt: Date.now() - 172800000,
  },
  {
    id: "3",
    mediaPath: "/hero/cliff-dive.png",
    mediaType: "image",
    caption: "Cliff Diving at Rick's Cafe - adrenaline and ocean views 🌊",
    merchantName: "Rick's Cafe",
    ctaUrl: "/deals",
    tags: ["adventure", "diving", "negril"],
    createdAt: Date.now() - 259200000,
  },
  {
    id: "4",
    mediaPath: "/hero/river-tour.png",
    mediaType: "image",
    caption: "Bamboo Rafting Tour - peaceful journey through paradise",
    merchantName: "Martha Brae Tours",
    ctaUrl: "/deals",
    tags: ["rafting", "nature", "montego bay"],
    createdAt: Date.now() - 345600000,
  },
];

// Analytics callbacks
const handleView = (itemId: string) => {
  console.log(`[Analytics] Viewed item: ${itemId}`);
};

const handleClickShop = (itemId: string) => {
  console.log(`[Analytics] Clicked shop on item: ${itemId}`);
};

const handleSwipeLeft = (itemId: string) => {
  console.log(`[Analytics] Swiped left to merchant: ${itemId}`);
};

export default function CreatorFeedPage() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    // Check if viewport is desktop (md breakpoint = 768px)
    const checkViewport = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    checkViewport();
    window.addEventListener("resize", checkViewport);

    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  // Prevent hydration mismatch
  if (!isMounted) {
    return (
      <div className="w-full h-screen bg-black flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <main className="w-full min-h-screen bg-black">
      {isDesktop ? (
        <CarouselDesktop
          items={mockFeedItems}
          onClickShop={handleClickShop}
        />
      ) : (
        <CreatorFeed
          items={mockFeedItems}
          onView={handleView}
          onClickShop={handleClickShop}
          onSwipeLeft={handleSwipeLeft}
        />
      )}
    </main>
  );
}
