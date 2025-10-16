"use client";
import { useState } from "react";
import { httpsCallable, getFunctions } from "firebase/functions";
import ReviewModal from "./ReviewModal";

type Props = { deal: any };

export default function FeedDealCard({ deal }: Props) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(deal.likeCount || 0);
  const [shareCount, setShareCount] = useState(deal.shareCount || 0);
  const [showReview, setShowReview] = useState(false);

  const toggle = async () => {
    setLiked((v) => !v);
    setLikeCount((n: number) => n + (liked ? -1 : +1));
    const fn = httpsCallable(getFunctions(), "toggleLike");
    await fn({ dealId: deal.id });
  };

  const share = async () => {
    try {
      await navigator.share?.({ title: deal.title, url: `${window.location.origin}/deals/${deal.id}` });
      setShareCount((n: number) => n + 1);
    } catch {}
    const fn = httpsCallable(getFunctions(), "recordShare");
    await fn({ dealId: deal.id, channel: "web-share" });
  };

  return (
    <div className="bg-white border-2 border-gray-200 rounded-xl p-4 mb-4 hover:border-green-700 transition">
      <h3 className="text-xl font-bold mb-2">{deal.title}</h3>
      {deal.image && (
        <img 
          src={deal.image} 
          alt={deal.title} 
          className="w-full h-48 object-cover rounded-lg mb-3"
        />
      )}
      <p className="text-gray-600 mb-3">{deal.subtitle}</p>
      
      <div className="flex items-center gap-4 text-sm flex-wrap">
        <button 
          onClick={toggle}
          className="flex items-center gap-1 hover:text-red-600 transition"
        >
          <span className="text-xl">{liked ? "♥" : "♡"}</span>
          <span>{likeCount}</span>
        </button>
        
        <button 
          onClick={share}
          className="flex items-center gap-1 hover:text-green-700 transition"
        >
          <span>↗</span>
          <span>Share ({shareCount})</span>
        </button>
        
        <button
          onClick={() => setShowReview(true)}
          className="flex items-center gap-1 hover:text-green-700 transition"
        >
          <span>✎</span>
          <span>Review</span>
        </button>
        
        <div className="flex items-center gap-1 text-yellow-500">
          <span>★</span>
          <span>{deal?.reviewStats?.avg?.toFixed?.(1) ?? "—"}</span>
          <span className="text-gray-500">({deal?.reviewStats?.count ?? 0})</span>
        </div>
        
        <a 
          href={`/deals/${deal.id}`}
          className="ml-auto bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition"
        >
          View Deal
        </a>
      </div>

      <ReviewModal
        open={showReview}
        onClose={() => setShowReview(false)}
        dealId={deal.id}
        onSubmitted={() => {}}
      />
    </div>
  );
}
