"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./SocialFeedCarousel.module.css";
import { mockFeed, type FeedItem } from "@/lib/mockFeed";

export default function SocialFeedCarousel({ items = mockFeed }: { items?: FeedItem[] } = {}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const router = useRouter();
  
  const snap = (idx: number) => {
    setActive(idx);
    wrapRef.current?.children[idx]?.scrollIntoView({ behavior: "smooth", inline: "center" });
  };

  const handleCTA = (url: string) => {
    if (url.startsWith("http")) {
      window.location.href = url;
    } else {
      router.push(url);
    }
  };

  return (
    <section>
      <div className={styles.row} ref={wrapRef}>
        {items.map((item, idx) => (
          <figure
            key={item.id}
            className={`${styles.card} ${idx === active ? styles.cardActive : ""}`}
            onClick={() => snap(idx)}
          >
            {item.type === "image" ? (
              <img src={item.media} alt={item.caption} className={styles.media} />
            ) : (
              <video src={item.media} className={styles.media} muted loop playsInline />
            )}
            <figcaption className={styles.caption}>
              <div className="text-sm font-bold mb-1">{item.merchant}</div>
              <div className="text-xs mb-3">{item.caption}</div>
              <button 
                className="lj-btn text-xs py-2 px-4"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCTA(item.ctaUrl);
                }}
              >
                Shop Now
              </button>
            </figcaption>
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
