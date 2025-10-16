"use client";

export default function DealActions({ deal }: { deal: any }) {
  if (!deal.delivery) return null;

  return (
    <div className="flex flex-wrap gap-3 mt-4">
      {deal.delivery?.pickup && (
        <button className="flex-1 min-w-[120px] bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition">
          🏪 Pickup
        </button>
      )}
      
      {deal.delivery?.providers?.map((p: any, i: number) => (
        <a 
          key={i} 
          href={p.orderUrl} 
          target="_blank" 
          rel="noreferrer"
          className="flex-1 min-w-[120px] bg-white border-2 border-gray-300 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition text-center"
        >
          {p.name === "doordash" ? "🚗 DoorDash" : "🚕 Uber Eats"}
        </a>
      ))}
    </div>
  );
}
