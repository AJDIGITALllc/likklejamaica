export type FeedItem = {
  id: string;
  media: string;
  type: "image" | "video";
  caption: string;
  merchant: string;
  ctaUrl: string;
};

const IK = "https://ik.imagekit.io/audiojones";

export const mockFeed: FeedItem[] = [
  {
    id: "p1",
    media: `${IK}/lj/seed/patty-vertical.jpg?tr=w-720,h-1280,fo-auto,q-85`,
    type: "image",
    caption: "Fresh patties baked hourly - authentic Jamaican flavor 🔥",
    merchant: "Kingston Bites",
    ctaUrl: "/deals",
  },
  {
    id: "p2",
    media: `${IK}/lj/seed/river-raft.mp4`,
    type: "video",
    caption: "Morning raft special - peaceful bamboo journey",
    merchant: "Martha Brae Rafting",
    ctaUrl: "/deals",
  },
  {
    id: "p3",
    media: "/hero/festival.png",
    type: "image",
    caption: "Reggae Festival VIP Pass - experience authentic culture",
    merchant: "Reggae Month",
    ctaUrl: "/deals",
  },
  {
    id: "p4",
    media: "/hero/cliff-dive.png",
    type: "image",
    caption: "Cliff Diving at Rick's Cafe - adrenaline and ocean views 🌊",
    merchant: "Rick's Cafe",
    ctaUrl: "/deals",
  },
];
