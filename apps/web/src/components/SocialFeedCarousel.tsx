"use client";
import { useRef, useState } from "react";
import styles from "./SocialFeedCarousel.module.css";

const items = [
  { src: "/assets/products/Likkle_Jamaica_Product_Image_Mockups_Jamaican_Patties.png", title: "Fresh patties, daily", type: "image" },
  { src: "/assets/products/Likkle_Jamaica_Product_Image_Mockups_Jerkchicken_Combo.png", title: "Jerk combo smoke-up", type: "image" },
  { src: "/assets/products/Likkle_Jamaica_Product_Image_Mockups_RiverTour.png", title: "River lime day trip", type: "image" },
  { src: "/assets/products/Likkle_Jamaica_Product_Image_Mockups_BobMarley_Tour.png", title: "Reggae culture walk", type: "image" },
];

export default function SocialFeedCarousel() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  
  const snap = (idx: number) => {
    setActive(idx);
    wrapRef.current?.children[idx]?.scrollIntoView({ behavior: "smooth", inline: "center" });
  };

  return (
    <section>
      <div className={styles.row} ref={wrapRef}>
        {items.map((item, idx) => (
          <figure
            key={item.src}
            className={`${styles.card} ${idx === active ? styles.cardActive : ""}`}
            onClick={() => snap(idx)}
          >
            <img src={item.src} alt={item.title} className={styles.media} />
            <figcaption className={styles.caption}>{item.title}</figcaption>
          </figure>
        ))}
      </div>
      <div className={styles.pips}>
        {items.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to item ${i + 1}`}
            className={i === active ? styles.dotActive : styles.dot}
            onClick={() => snap(i)}
          />
        ))}
      </div>
    </section>
  );
}
