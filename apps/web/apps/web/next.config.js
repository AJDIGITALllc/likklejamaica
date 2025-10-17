/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "ik.imagekit.io" }],
  },
  experimental: {
    allowedDevOrigins: ["https://*.replit.dev"],
  },
};
module.exports = nextConfig;
