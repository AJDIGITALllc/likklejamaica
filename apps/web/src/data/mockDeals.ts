// Mock Jamaican deals for MVP prototype
export const mockJamaicanDeals = [
  {
    id: "deal-1",
    title: "Scotchies Jerk Chicken Combo",
    merchantName: "Scotchies Jerk Centre",
    description: "Authentic jerk chicken with festival and bammy. Montego Bay's finest!",
    price: 1500, // in cents ($15.00)
    originalPrice: 2500,
    discount: 40,
    category: "Food",
    city: "Montego Bay",
    imageUrl: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800",
    active: true,
    inventory: 50,
    redemptionCount: 0,
    validUntil: new Date("2025-12-31").toISOString(),
    theme: "Jamaican Cuisine"
  },
  {
    id: "deal-2",
    title: "Golden Krust Beef Patty 6-Pack",
    merchantName: "Golden Krust Caribbean Bakery",
    description: "Six delicious beef patties fresh from the oven. Perfect for lunch!",
    price: 800, // $8.00
    originalPrice: 1200,
    discount: 33,
    category: "Food",
    city: "Kingston",
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800",
    active: true,
    inventory: 100,
    redemptionCount: 0,
    validUntil: new Date("2025-12-31").toISOString(),
    theme: "Jamaican Cuisine"
  },
  {
    id: "deal-3",
    title: "Appleton Estate Rum Tasting",
    merchantName: "Appleton Estate",
    description: "Premium rum tasting experience with distillery tour. Includes 3 signature rums.",
    price: 3500, // $35.00
    originalPrice: 5000,
    discount: 30,
    category: "Experiences",
    city: "St. Elizabeth",
    imageUrl: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800",
    active: true,
    inventory: 20,
    redemptionCount: 0,
    validUntil: new Date("2025-12-31").toISOString(),
    theme: "Jamaican Culture"
  },
  {
    id: "deal-4",
    title: "Blue Mountain Coffee Bundle",
    merchantName: "Café Blue",
    description: "2 pounds of authentic Jamaica Blue Mountain Coffee. World-renowned flavor!",
    price: 4500, // $45.00
    originalPrice: 6000,
    discount: 25,
    category: "Retail",
    city: "Kingston",
    imageUrl: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800",
    active: true,
    inventory: 75,
    redemptionCount: 0,
    validUntil: new Date("2025-12-31").toISOString(),
    theme: "Jamaican Products"
  },
  {
    id: "deal-5",
    title: "Bob Marley Museum Tour",
    merchantName: "Bob Marley Foundation",
    description: "Guided tour of Bob Marley's former home. Experience reggae history!",
    price: 2000, // $20.00
    originalPrice: 3500,
    discount: 43,
    category: "Experiences",
    city: "Kingston",
    imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800",
    active: true,
    inventory: 30,
    redemptionCount: 0,
    validUntil: new Date("2025-12-31").toISOString(),
    theme: "Jamaican Culture"
  },
  {
    id: "deal-6",
    title: "Dunn's River Falls Adventure",
    merchantName: "Dunn's River Falls Park",
    description: "Climb the famous waterfalls + beach access. All day adventure!",
    price: 2800, // $28.00
    originalPrice: 4000,
    discount: 30,
    category: "Experiences",
    city: "Ocho Rios",
    imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800",
    active: true,
    inventory: 40,
    redemptionCount: 0,
    validUntil: new Date("2025-12-31").toISOString(),
    theme: "Jamaica Tourism"
  },
  {
    id: "deal-7",
    title: "Walkerswood Jerk Seasoning Kit",
    merchantName: "Walkerswood Caribbean Foods",
    description: "Complete jerk seasoning collection. Bring Jamaica home!",
    price: 1200, // $12.00
    originalPrice: 1800,
    discount: 33,
    category: "Retail",
    city: "Montego Bay",
    imageUrl: "https://images.unsplash.com/photo-1596040033229-a0b3e2fd76f1?w=800",
    active: true,
    inventory: 150,
    redemptionCount: 0,
    validUntil: new Date("2025-12-31").toISOString(),
    theme: "Jamaican Products"
  },
  {
    id: "deal-8",
    title: "Devon House I-Scream Treats",
    merchantName: "Devon House",
    description: "4 scoops of legendary Jamaican ice cream. Choose your favorite flavors!",
    price: 900, // $9.00
    originalPrice: 1400,
    discount: 36,
    category: "Food",
    city: "Kingston",
    imageUrl: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=800",
    active: true,
    inventory: 80,
    redemptionCount: 0,
    validUntil: new Date("2025-12-31").toISOString(),
    theme: "Jamaican Cuisine"
  },
  {
    id: "deal-9",
    title: "Reggae Sumfest VIP Tickets",
    merchantName: "Reggae Sumfest",
    description: "VIP weekend pass to Jamaica's biggest music festival!",
    price: 15000, // $150.00
    originalPrice: 25000,
    discount: 40,
    category: "Events",
    city: "Montego Bay",
    imageUrl: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800",
    active: true,
    inventory: 10,
    redemptionCount: 0,
    validUntil: new Date("2025-07-31").toISOString(),
    theme: "Jamaican Culture"
  },
  {
    id: "deal-10",
    title: "Miss T's Kitchen Sunday Brunch",
    merchantName: "Miss T's Kitchen",
    description: "All-you-can-eat Jamaican brunch. Ackee, saltfish, callaloo & more!",
    price: 2200, // $22.00
    originalPrice: 3500,
    discount: 37,
    category: "Food",
    city: "Miami",
    imageUrl: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800",
    active: true,
    inventory: 60,
    redemptionCount: 0,
    validUntil: new Date("2025-12-31").toISOString(),
    theme: "Jamaican Cuisine"
  }
];

export type Deal = typeof mockJamaicanDeals[0];
