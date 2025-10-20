import { Metadata } from "next";
import CreatorFeed, { FeedItem } from "@/components/CreatorFeed";

export const metadata: Metadata = {
  title: "Creator Feed | Likkle Jamaica",
  description: "Discover authentic Jamaican products from local creators and merchants",
  openGraph: {
    title: "Creator Feed | Likkle Jamaica",
    description: "Swipe through exclusive deals from Jamaican creators",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creator Feed | Likkle Jamaica",
    description: "Discover authentic Jamaican products from local creators",
  },
};

// Mock seed data with ImageKit paths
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

// Analytics callbacks (placeholder - connect to your analytics service)
const handleView = (itemId: string) => {
  console.log(`[Analytics] Viewed item: ${itemId}`);
  // TODO: Send to analytics service (e.g., PostHog, Mixpanel, GA4)
};

const handleClickShop = (itemId: string) => {
  console.log(`[Analytics] Clicked shop on item: ${itemId}`);
  // TODO: Track conversion funnel
};

const handleSwipeLeft = (itemId: string) => {
  console.log(`[Analytics] Swiped left to merchant: ${itemId}`);
  // TODO: Track swipe-to-merchant gesture
};

export default function FeedPage() {
  return (
    <main className="w-full h-screen bg-black overflow-hidden">
      <CreatorFeed
        items={mockFeedItems}
        onView={handleView}
        onClickShop={handleClickShop}
        onSwipeLeft={handleSwipeLeft}
      />
    </main>
  );
}
