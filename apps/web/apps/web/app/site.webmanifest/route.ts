import { NextResponse } from "next/server";
export function GET() {
  return NextResponse.json({
    name: "Likkle Jamaica",
    short_name: "LikkleJA",
    icons: [
      { src: "https://ik.imagekit.io/audiojones/lj/assets/favicons/android-chrome-192.png", sizes: "192x192", type: "image/png" },
      { src: "https://ik.imagekit.io/audiojones/lj/assets/favicons/android-chrome-512.png", sizes: "512x512", type: "image/png" }
    ],
    theme_color: "#000000",
    background_color: "#000000",
    display: "standalone"
  });
}
