// Seed Partner Content for Discovery Feed Carousel
// Run: node scripts/seed-partner-content.js

const admin = require('firebase-admin');
const serviceAccount = require('../serviceAccountKey.json'); // Add your service account key

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

const partnerContent = [
  {
    id: 'festival-vibes',
    title: 'Festival Vibes 🎉',
    subtitle: 'Join the celebration',
    media: {
      type: 'image',
      url: '/attached_assets/IMG_9634_1760630435013.png'
    },
    cta: {
      text: 'Explore Events',
      href: '/deals?category=events'
    },
    tags: ['events', 'culture', 'music'],
    geo: { city: 'Kingston', lat: 18.0179, lng: -76.8099 },
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    active: true
  },
  {
    id: 'street-food-paradise',
    title: 'Street Food Paradise 🍲',
    subtitle: 'Authentic Jamaican flavors',
    media: {
      type: 'image',
      url: '/attached_assets/IMG_9631_1760630435013.png'
    },
    cta: {
      text: 'Find Street Food',
      href: '/deals?tags=street-food'
    },
    tags: ['food', 'street-food', 'authentic'],
    geo: { city: 'Kingston', lat: 18.0179, lng: -76.8099 },
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    active: true
  },
  {
    id: 'market-fresh',
    title: 'Market Fresh Deals 🥭',
    subtitle: 'Farm to table deliciousness',
    media: {
      type: 'image',
      url: '/attached_assets/IMG_9632_1760630435013.png'
    },
    cta: {
      text: 'Shop Local',
      href: '/deals?tags=fresh'
    },
    tags: ['food', 'fresh', 'market'],
    geo: { city: 'Kingston', lat: 18.0179, lng: -76.8099 },
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    active: true
  },
  {
    id: 'bakery-delights',
    title: 'Fresh Bakery Treats 🥐',
    subtitle: 'Sweet & savory pastries',
    media: {
      type: 'image',
      url: '/attached_assets/IMG_9633_1760630435013.png'
    },
    cta: {
      text: 'View Bakeries',
      href: '/deals?tags=bakery'
    },
    tags: ['food', 'bakery', 'dessert'],
    geo: { city: 'Kingston', lat: 18.0179, lng: -76.8099 },
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    active: true
  },
  {
    id: 'farm-produce',
    title: 'Fresh Farm Produce 🍅',
    subtitle: 'Locally grown, daily fresh',
    media: {
      type: 'image',
      url: '/attached_assets/IMG_9630_1760630435013.png'
    },
    cta: {
      text: 'Shop Produce',
      href: '/deals?category=retail'
    },
    tags: ['food', 'produce', 'farm'],
    geo: { city: 'Kingston', lat: 18.0179, lng: -76.8099 },
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    active: true
  },
  {
    id: 'jerk-chicken-special',
    title: 'Jerk Chicken Deals 🔥',
    subtitle: 'Smoky, spicy, authentic',
    media: {
      type: 'image',
      url: '/attached_assets/IMG_9628_1760630435013.png'
    },
    cta: {
      text: 'Get Jerk Chicken',
      href: '/deals?tags=jerk'
    },
    tags: ['food', 'jerk', 'chicken'],
    geo: { city: 'Kingston', lat: 18.0179, lng: -76.8099 },
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    active: true
  },
  {
    id: 'island-dining',
    title: 'Island Dining Experience 🍻',
    subtitle: 'Good food, great vibes',
    media: {
      type: 'image',
      url: '/attached_assets/IMG_9629_1760630435013.png'
    },
    cta: {
      text: 'Find Restaurants',
      href: '/deals?category=food'
    },
    tags: ['food', 'dining', 'experience'],
    geo: { city: 'Montego Bay', lat: 18.4762, lng: -77.8939 },
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    active: true
  },
  {
    id: 'vendor-showcase-1',
    title: 'Local Vendor Spotlight 🎬',
    subtitle: 'Meet our partners',
    media: {
      type: 'video',
      url: '/attached_assets/Young_vendor_slicing_202510161147_27ub7_1760630435012.mp4',
      thumbnail: '/attached_assets/IMG_9631_1760630435013.png'
    },
    cta: {
      text: 'Watch More',
      href: '/feed'
    },
    tags: ['video', 'vendor', 'story'],
    geo: { city: 'Kingston', lat: 18.0179, lng: -76.8099 },
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    active: true
  },
  {
    id: 'food-prep-video',
    title: 'Behind the Scenes 🎥',
    subtitle: 'See how it\'s made',
    media: {
      type: 'video',
      url: '/attached_assets/A_handheld_vertical_202510161135_ioza7_1760630435013.mp4',
      thumbnail: '/attached_assets/IMG_9628_1760630435013.png'
    },
    cta: {
      text: 'Explore More',
      href: '/feed'
    },
    tags: ['video', 'food', 'cooking'],
    geo: { city: 'Kingston', lat: 18.0179, lng: -76.8099 },
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    active: true
  },
  {
    id: 'market-tour-video',
    title: 'Market Tour 🛒',
    subtitle: 'Explore local markets',
    media: {
      type: 'video',
      url: '/attached_assets/A_handheld_vertical_202510161124_kk2yh_1760630435013.mp4',
      thumbnail: '/attached_assets/IMG_9632_1760630435013.png'
    },
    cta: {
      text: 'Shop Now',
      href: '/deals?tags=market'
    },
    tags: ['video', 'market', 'tour'],
    geo: { city: 'Kingston', lat: 18.0179, lng: -76.8099 },
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    active: true
  },
  {
    id: 'promo-video',
    title: 'Likkle Jamaica Stories 📱',
    subtitle: 'Discover the culture',
    media: {
      type: 'video',
      url: '/attached_assets/download_1760630435013.mp4',
      thumbnail: '/attached_assets/IMG_9634_1760630435013.png'
    },
    cta: {
      text: 'Learn More',
      href: '/about'
    },
    tags: ['video', 'promo', 'culture'],
    geo: { city: 'Kingston', lat: 18.0179, lng: -76.8099 },
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    active: true
  }
];

async function seedContent() {
  console.log('🌱 Seeding partner content...\n');
  
  const batch = db.batch();
  
  partnerContent.forEach(content => {
    const ref = db.collection('partner_content').doc(content.id);
    batch.set(ref, content);
    console.log(`✅ Added: ${content.title}`);
  });
  
  await batch.commit();
  
  console.log(`\n🎉 Successfully seeded ${partnerContent.length} partner content items!`);
  console.log('\nContent includes:');
  console.log(`- ${partnerContent.filter(c => c.media.type === 'image').length} images`);
  console.log(`- ${partnerContent.filter(c => c.media.type === 'video').length} videos`);
  console.log('\n✨ Your feed carousel is ready!');
  
  process.exit(0);
}

seedContent().catch(console.error);
