"use client";
import { useEffect, useState } from "react";
import { httpsCallable, getFunctions } from "firebase/functions";
import Link from "next/link";

type Deal = {
  id: string;
  title: string;
  distKm: number;
  priceCents?: number;
  tags?: string[];
  delivery?: { 
    pickup?: boolean; 
    providers?: { name: "doordash"|"uber_eats"; orderUrl: string }[] 
  };
};

export default function GeoNudge() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setLoading(false);
      return;
    }
    
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const fn = httpsCallable(getFunctions(), "recommendNearby");
          const res: any = await fn({ 
            lat: pos.coords.latitude, 
            lng: pos.coords.longitude, 
            radiusKm: 15 
          });
          setDeals(res.data.deals || []);
        } catch (e: any) {
          console.error("Geo nudge error:", e);
          setErr(e?.message || "Failed to load recommendations");
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        console.log("Location permission denied or unavailable");
        setLoading(false);
      }
    );
  }, []);

  if (loading || err || deals.length === 0) return null;

  const top = deals[0];
  const price = top.priceCents ? `$${(top.priceCents / 100).toFixed(2)}` : "";

  return (
    <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-4 mb-6 shadow-sm">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-2xl">📍</span>
        <div>
          <div className="font-bold text-gray-900">Nearby pick for you!</div>
          <div className="text-sm text-gray-600">
            {top.distKm.toFixed(1)} km away
          </div>
        </div>
      </div>
      
      <div className="mb-3">
        <div className="font-semibold text-lg text-gray-900">{top.title}</div>
        {price && <div className="text-green-700 font-bold">{price}</div>}
      </div>

      <div className="flex flex-wrap gap-2">
        <Link 
          href={`/deals/${top.id}`}
          className="bg-green-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-800 transition text-sm"
        >
          View Deal
        </Link>
        
        {top.delivery?.pickup && (
          <Link 
            href={`/deals/${top.id}`}
            className="bg-white border-2 border-gray-300 text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-50 transition text-sm"
          >
            🏪 Pickup
          </Link>
        )}
        
        {top.delivery?.providers?.map((p, i) => (
          <a 
            key={i} 
            href={p.orderUrl} 
            target="_blank" 
            rel="noreferrer"
            className="bg-white border-2 border-gray-300 text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-50 transition text-sm"
          >
            {p.name === "doordash" ? "🚗 DoorDash" : "🚕 Uber Eats"}
          </a>
        ))}
      </div>
    </div>
  );
}
