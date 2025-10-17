"use client";

import { useState, useRef } from "react";
import dynamic from "next/dynamic";
import { ik } from "@/lib/imagekit";
import type { FeedItem } from "./CreatorFeed";

const ReactPlayer = dynamic(() => import("react-player/lazy"), { ssr: false });

interface CarouselDesktopProps {
  items: FeedItem[];
  onClickShop?: (itemId: string) => void;
}

export default function CarouselDesktop({
  items,
  onClickShop,
}: CarouselDesktopProps): JSX.Element {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const cardsPerPage = 3;
  const totalPages = Math.ceil(items.length / cardsPerPage);

  const handleShopClick = (item: FeedItem) => {
    if (!item.ctaUrl) return;
    onClickShop?.(item.id);
    window.location.href = item.ctaUrl;
  };

  const paginatedItems = items.slice(
    currentPage * cardsPerPage,
    (currentPage + 1) * cardsPerPage
  );

  const goToNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
  };

  const goToPrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div className="hidden md:block w-full py-12 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white">Creator Deals</h2>
          
          {totalPages > 1 && (
            <div className="flex gap-2">
              <button
                onClick={goToPrevPage}
                disabled={currentPage === 0}
                className="px-4 py-2 bg-white/10 text-white rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/20 transition-colors"
                aria-label="Previous page"
              >
                ←
              </button>
              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages - 1}
                className="px-4 py-2 bg-white/10 text-white rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/20 transition-colors"
                aria-label="Next page"
              >
                →
              </button>
            </div>
          )}
        </div>

        {/* 3-card grid */}
        <div className="grid grid-cols-3 gap-6">
          {paginatedItems.map((item) => (
            <div
              key={item.id}
              className="group relative bg-zinc-900 rounded-xl overflow-hidden transition-transform hover:scale-[1.02]"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* 9:16 aspect ratio container */}
              <div className="relative aspect-[9/16] overflow-hidden">
                {item.mediaType === "video" ? (
                  <ReactPlayer
                    url={ik(item.mediaPath)}
                    playing={hoveredId === item.id}
                    loop
                    muted
                    width="100%"
                    height="100%"
                    style={{ objectFit: "cover" }}
                    config={{
                      file: {
                        attributes: {
                          style: {
                            objectFit: "cover",
                            width: "100%",
                            height: "100%",
                          },
                        },
                      },
                    }}
                  />
                ) : (
                  <img
                    src={ik(item.mediaPath, "w-600,h-1067,fo-auto")}
                    alt={item.caption || item.merchantName}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                )}

                {/* Gradient overlay */}
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

                {/* Content overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="text-white font-bold text-lg mb-1 line-clamp-1">
                    {item.merchantName}
                  </h3>
                  {item.caption && (
                    <p className="text-white/80 text-sm mb-3 line-clamp-2">
                      {item.caption}
                    </p>
                  )}
                  {item.tags && item.tags.length > 0 && (
                    <div className="flex gap-1.5 mb-3 flex-wrap">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-0.5 bg-white/20 text-white rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Shop Now button */}
                  <button
                    onClick={() => handleShopClick(item)}
                    disabled={!item.ctaUrl}
                    className="w-full py-3 bg-white text-black font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:bg-gray-100 active:scale-95"
                    role="button"
                    aria-label={`Shop now at ${item.merchantName}`}
                  >
                    Shop Now
                  </button>
                </div>
              </div>

              {/* Hover indicator */}
              {item.mediaType === "video" && (
                <div
                  className={`absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center transition-opacity ${
                    hoveredId === item.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <div className="w-0 h-0 border-l-[8px] border-l-white border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent ml-1" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Page indicators */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentPage(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentPage ? "bg-white w-8" : "bg-white/30"
                }`}
                aria-label={`Go to page ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
