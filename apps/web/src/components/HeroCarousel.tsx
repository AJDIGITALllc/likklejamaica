"use client";
import { useEffect, useState } from "react";
import styles from "./HeroCarousel.module.css";

const slides = [
  "/assets/products/Likkle_Jamaica_Product_Image_Mockups_Jamaican_Patties.png",
  "/assets/products/Likkle_Jamaica_Product_Image_Mockups_Jerkchicken_Combo.png",
  "/assets/products/Likkle_Jamaica_Product_Image_Mockups_RiverTour.png",
  "/assets/products/Likkle_Jamaica_Product_Image_Mockups_BobMarley_Tour.png",
];

export default function HeroCarousel() {
  const [i, setI] = useState(0);
  
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className={styles.wrap}>
      {slides.map((src, idx) => (
        <img
          key={src}
          src={src}
          alt="Likkle Jamaica hero"
          className={idx === i ? styles.slideActive : styles.slide}
        />
      ))}
      <div className={styles.copyBox}>
        <h1>Find your local Jamaica—anywhere.</h1>
        <p>Deals, eats & experiences with big Irie vibes. Welcome home.</p>
      </div>
    </section>
  );
}
