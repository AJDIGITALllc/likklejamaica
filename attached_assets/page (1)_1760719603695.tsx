"use client";

import { useEffect, useState } from "react";
import CreatorFeed, { FeedItem } from "@/components/CreatorFeed";
import CarouselDesktop from "@/components/CarouselDesktop";

// Same mock data as feed page
const mockFeedItems: FeedItem[] = [
  {
    id: "1",
    mediaPath: "/lj/seed/patty.mp4",
    mediaType: "video",
    caption: "Authentic Jamaican beef patty - flaky crust, spicy filling 🔥",
    merchantName: "Devon House Bakery",
    ctaUrl: "https://example.com/devon-house",
    tags: ["patty", "jamaican", "food"],
    createdAt: Date.now() - 86400000,
  },
  {
    id: "2",
    mediaPath: "/lj/seed/jerk-chicken.jpg",
    mediaType: "image",
    caption: "Smoky jerk chicken with traditional pimento wood seasoning",
    merchantName: "Scotchies Restaurant",
    ctaUrl: "https://example.com/scotchies",
    tags: ["jerk", "chicken", "authentic"],
    createdAt: Date.now() - 172800000,
  },
  {
    id: "3",
    mediaPath: "/lj/seed/rum-punch.mp4",
    mediaType: "video",
    caption: "Caribbean rum punch - perfect blend of tropical flavors 🍹",
    merchantName: "Island Vibes Bar",
    ctaUrl: "https://example.com/island-vibes",
    tags: ["drinks", "rum", "tropical"],
    createdAt: Date.now() - 259200000,
  },
  {
    id: "4",
    mediaPath: "/lj/seed/ackee-saltfish.jpg",
    mediaType: "image",
    caption: "National dish: Ackee & Saltfish with breadfruit and callaloo",
    merchantName: "Tropic Isle Kitchen",
    ctaUrl: "https://example.com/tropic-isle",
    tags: ["ackee", "breakfast", "traditional"],
    createdAt: Date.now() - 345600000,
  },
  {
    id: "5",
    mediaPath: "/lj/seed/blue-mountain-coffee.mp4",
    mediaType: "video",
    caption: "World-renowned Blue Mountain coffee - smooth, rich, aromatic ☕",
    merchantName: "Cafe Blue",
    ctaUrl: "https://example.com/cafe-blue",
    tags: ["coffee", "bluemountain", "premium"],
    createdAt: Date.now() - 432000000,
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

export default function HomePage() {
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
