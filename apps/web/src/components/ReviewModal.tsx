"use client";
import { useState } from "react";
import { getFunctions, httpsCallable } from "firebase/functions";

export default function ReviewModal({
  open,
  onClose,
  dealId,
  onSubmitted,
}: {
  open: boolean;
  onClose: () => void;
  dealId: string;
  onSubmitted?: () => void;
}) {
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const fx = getFunctions();

  const submit = async () => {
    try {
      setBusy(true);
      await httpsCallable(fx, "addReview")({ dealId, rating, text });
      setText("");
      setRating(5);
      onSubmitted?.();
      onClose();
    } catch (error) {
      console.error("Error submitting review:", error);
    } finally {
      setBusy(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-35 flex items-end justify-center p-4" onClick={onClose}>
      <div
        className="w-full max-w-lg bg-white rounded-xl p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-xl font-bold mb-4">Rate this deal</h3>
        
        <div className="flex gap-2 mb-4">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setRating(n)}
              className="bg-transparent border-none cursor-pointer p-0"
            >
              <span className={`text-3xl ${n <= rating ? "text-yellow-500" : "text-gray-300"}`}>
                {n <= rating ? "★" : "☆"}
              </span>
            </button>
          ))}
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a quick review (optional)"
          rows={4}
          className="w-full border-2 border-gray-300 rounded-lg p-3 mb-4 resize-y focus:border-green-700 outline-none"
        />

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            disabled={busy}
            className="px-4 py-2 rounded-lg bg-gray-200 border border-gray-300 hover:bg-gray-300 transition disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={submit}
            disabled={busy}
            className="px-4 py-2 rounded-lg bg-green-700 text-white hover:bg-green-800 transition disabled:opacity-50"
          >
            {busy ? "Submitting..." : "Submit"}
          </button>
        </div>
      </div>
    </div>
  );
}
