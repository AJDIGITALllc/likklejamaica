"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import { ik } from "@/lib/imagekit";

const ReactPlayer = dynamic(() => import("react-player/lazy"), { ssr: false });

export type FeedItem = {
  id: string;
  mediaPath: string;
  mediaType: "video" | "image";
  caption?: string;
  merchantName: string;
  ctaUrl: string;
  tags?: string[];
  createdAt?: number;
};

interface CreatorFeedProps {
  items: FeedItem[];
  onView?: (itemId: string) => void;
  onClickShop?: (itemId: string) => void;
  onSwipeLeft?: (itemId: string) => void;
}

export default function CreatorFeed({
  items,
  onView,
  onClickShop,
  onSwipeLeft,
}: CreatorFeedProps): JSX.Element {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const lastSwipeRef = useRef<number>(0);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const videoRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  const currentItem = items[currentIndex];
  const SWIPE_DEBOUNCE = 300;
  const SWIPE_THRESHOLD = 50;

  // Navigate to merchant URL
  const navigateToMerchant = useCallback(
    (item: FeedItem) => {
      if (!item.ctaUrl) return;
      onSwipeLeft?.(item.id);
      window.location.href = item.ctaUrl;
    },
    [onSwipeLeft]
  );

  // Change item with bounds checking
  const changeItem = useCallback(
    (direction: "next" | "prev") => {
      const now = Date.now();
      if (now - lastSwipeRef.current < SWIPE_DEBOUNCE) return;
      lastSwipeRef.current = now;

      setCurrentIndex((prev) => {
        const newIndex =
          direction === "next"
            ? Math.min(prev + 1, items.length - 1)
            : Math.max(prev - 1, 0);
        return newIndex;
      });
    },
    [items.length]
  );

  // Touch handlers for swipe gestures
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      time: Date.now(),
    };
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (!touchStartRef.current) return;

      const deltaX = e.changedTouches[0].clientX - touchStartRef.current.x;
      const deltaY = e.changedTouches[0].clientY - touchStartRef.current.y;
      const deltaTime = Date.now() - touchStartRef.current.time;

      touchStartRef.current = null;

      // Velocity-based swipe detection
      if (deltaTime > 500) return;

      const absDeltaX = Math.abs(deltaX);
      const absDeltaY = Math.abs(deltaY);

      // LEFT swipe to merchant (prioritize horizontal)
      if (
        deltaX < -SWIPE_THRESHOLD &&
        absDeltaX > absDeltaY &&
        currentItem?.ctaUrl
      ) {
        navigateToMerchant(currentItem);
        return;
      }

      // Vertical swipes
      if (absDeltaY > SWIPE_THRESHOLD && absDeltaY > absDeltaX) {
        if (deltaY < 0) {
          changeItem("next");
        } else {
          changeItem("prev");
        }
      }
    },
    [currentItem, navigateToMerchant, changeItem]
  );

  // Wheel handler for desktop
  const handleWheel = useCallback(
    (e: WheelEvent) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) < 10) return;

      if (e.deltaY > 0) {
        changeItem("next");
      } else {
        changeItem("prev");
      }
    },
    [changeItem]
  );

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          changeItem("next");
          break;
        case "ArrowUp":
          e.preventDefault();
          changeItem("prev");
          break;
        case "ArrowLeft":
          e.preventDefault();
          if (currentItem?.ctaUrl) {
            navigateToMerchant(currentItem);
          }
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [changeItem, currentItem, navigateToMerchant]);

  // Wheel event listener
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [handleWheel]);

  // Analytics: trigger onView when item changes
  useEffect(() => {
    if (currentItem) {
      onView?.(currentItem.id);
    }
  }, [currentItem, onView]);

  // IntersectionObserver for video autoplay
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const itemId = entry.target.getAttribute("data-item-id");
          if (entry.isIntersecting && itemId === currentItem?.id) {
            setIsPlaying(true);
          } else {
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.5 }
    );

    const currentVideo = videoRefs.current.get(currentItem?.id);
    if (currentVideo && observerRef.current) {
      observerRef.current.observe(currentVideo);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [currentItem]);

  // Prefetch next item media (lightweight)
  useEffect(() => {
    if (currentIndex < items.length - 1) {
      const nextItem = items[currentIndex + 1];
      const img = new Image();
      img.src = ik(nextItem.mediaPath, "w-400,h-711");
    }
  }, [currentIndex, items]);

  const handleShopClick = () => {
    if (!currentItem?.ctaUrl) return;
    onClickShop?.(currentItem.id);
    window.location.href = currentItem.ctaUrl;
  };

  if (!items.length) {
    return (
      <div className="flex items-center justify-center h-screen bg-black text-white">
        No items available
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-black"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Safe area padding for iOS */}
      <div className="absolute inset-0 pb-safe">
        {/* Current item */}
        <div
          key={currentItem.id}
          ref={(el) => {
            if (el) videoRefs.current.set(currentItem.id, el);
          }}
          data-item-id={currentItem.id}
          className="relative w-full h-full flex items-center justify-center"
        >
          {/* Media container - 9:16 aspect ratio */}
          <div className="relative w-full h-full max-w-[100vh_*_9/16] mx-auto">
            {currentItem.mediaType === "video" ? (
              <ReactPlayer
                url={ik(currentItem.mediaPath)}
                playing={isPlaying}
                loop
                muted
                width="100%"
                height="100%"
                style={{ objectFit: "cover" }}
                config={{
                  file: {
                    attributes: {
                      style: { objectFit: "cover", width: "100%", height: "100%" },
                    },
                  },
                }}
              />
            ) : (
              <img
                src={ik(currentItem.mediaPath, "w-1080,h-1920,fo-auto")}
                alt={currentItem.caption || currentItem.merchantName}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            )}

            {/* Gradient overlay */}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

            {/* Content overlay */}
            <div className="absolute inset-x-0 bottom-0 p-6 pb-safe text-white">
              <div className="mb-4">
                <h3 className="text-xl font-bold mb-1">
                  {currentItem.merchantName}
                </h3>
                {currentItem.caption && (
                  <p className="text-sm opacity-90 line-clamp-2">
                    {currentItem.caption}
                  </p>
                )}
                {currentItem.tags && currentItem.tags.length > 0 && (
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {currentItem.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 bg-white/20 rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Shop Now CTA */}
              <button
                onClick={handleShopClick}
                disabled={!currentItem.ctaUrl}
                className="w-full py-4 bg-white text-black font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-transform active:scale-95"
                role="button"
                aria-label={`Shop now at ${currentItem.merchantName}`}
              >
                Shop Now
              </button>
            </div>
          </div>

          {/* Navigation indicators */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2">
            {items.map((_, idx) => (
              <div
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  idx === currentIndex
                    ? "bg-white h-8"
                    : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
