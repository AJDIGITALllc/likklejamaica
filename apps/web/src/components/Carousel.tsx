"use client";
import { useRef } from "react";

export default function Carousel({ items }: { items: any[] }) {
  const ref = useRef<HTMLDivElement>(null);
  
  if (!items || items.length === 0) return null;
  
  return (
    <div className="py-4">
      <h3 className="text-lg font-bold mb-3">Discover Local Partners 🇯🇲</h3>
      <div
        ref={ref}
        className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide"
        style={{
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {items.map((item) => (
          <div 
            key={item.id} 
            className="flex-shrink-0 w-64 bg-white border-2 border-gray-200 rounded-xl p-3 snap-start"
          >
            {item.media?.url && (
              <img 
                src={item.media.url} 
                alt={item.title} 
                className="w-full h-32 object-cover rounded-lg mb-2"
              />
            )}
            <div className="font-semibold text-sm">{item.title}</div>
            {item.cta?.href && (
              <a 
                href={item.cta.href} 
                className="text-green-700 text-sm hover:underline inline-block mt-2"
              >
                Learn More →
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
