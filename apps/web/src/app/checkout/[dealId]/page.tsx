"use client";
import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { mockJamaicanDeals } from "@/data/mockDeals";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function CheckoutPage() {
  const params = useParams();
  const dealId = params.dealId as string;
  const deal = mockJamaicanDeals.find(d => d.id === dealId);
  
  const [loading, setLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [qrCode, setQrCode] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
    agreeTerms: false,
  });

  if (!deal) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold mb-4">Deal Not Found</h1>
          <Link href="/deals" className="text-green-700 hover:underline">
            Browse All Deals
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate Stripe payment processing
    setTimeout(() => {
      // Generate mock QR code
      const mockQR = `QR-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      setQrCode(mockQR);
      setPaymentSuccess(true);
      setLoading(false);
    }, 2000);
  };

  const discountPercent = Math.round(((deal.originalPrice - deal.price) / deal.originalPrice) * 100);
  const savings = (deal.originalPrice - deal.price) / 100;

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        
        <div className="max-w-2xl mx-auto px-4 py-16">
          {/* Success Animation */}
          <div className="bg-white rounded-lg shadow-xl p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <h1 className="text-3xl font-bold mb-2">Payment Successful! 🎉</h1>
            <p className="text-gray-600 mb-8">Your deal is ready to use</p>

            {/* Deal Info */}
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <img src={deal.imageUrl} alt={deal.title} className="w-full h-48 object-cover rounded-lg mb-4" />
              <h2 className="text-xl font-bold mb-2">{deal.title}</h2>
              <p className="text-gray-600 mb-2">{deal.merchantName}</p>
              <div className="text-2xl font-bold text-green-700">
                ${(deal.price / 100).toFixed(2)}
              </div>
            </div>

            {/* QR Code */}
            <div className="bg-gradient-to-br from-green-700 to-green-800 text-white rounded-lg p-8 mb-6">
              <h3 className="text-xl font-bold mb-4">Your QR Code</h3>
              <div className="bg-white rounded-lg p-8 mb-4">
                <div className="w-48 h-48 bg-gray-200 mx-auto flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-2">📱</div>
                    <div className="text-sm text-gray-600 font-mono">{qrCode}</div>
                  </div>
                </div>
              </div>
              <p className="text-sm opacity-90">Show this code at {deal.merchantName} to redeem</p>
            </div>

            {/* Instructions */}
            <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-6 mb-6 text-left">
              <h3 className="font-bold text-lg mb-3">How to Redeem</h3>
              <ol className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="font-bold">1.</span>
                  <span>Visit {deal.merchantName} in {deal.city}</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold">2.</span>
                  <span>Show your QR code to the staff</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold">3.</span>
                  <span>Enjoy your authentic Jamaican experience!</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold">4.</span>
                  <span>Leave a review to help other customers</span>
                </li>
              </ol>
            </div>

            {/* Email Confirmation */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-blue-800">
                ✉️ Confirmation email sent to <strong>{formData.email}</strong>
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Link href="/profile" className="flex-1">
                <button className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition">
                  View in Profile
                </button>
              </Link>
              <Link href="/deals" className="flex-1">
                <button className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition">
                  Browse More Deals
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Complete Your Purchase</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Checkout Form */}
          <div>
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-6">Payment Information</h2>

              {/* Email */}
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3"
                />
                <p className="text-xs text-gray-500 mt-1">Receipt and QR code will be sent here</p>
              </div>

              {/* Name */}
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3"
                />
              </div>

              {/* Card Number */}
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Card Number *</label>
                <input
                  type="text"
                  required
                  value={formData.cardNumber}
                  onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                  placeholder="4242 4242 4242 4242"
                  maxLength={19}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Test card: 4242 4242 4242 4242
                </p>
              </div>

              {/* Expiry & CVC */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Expiry *</label>
                  <input
                    type="text"
                    required
                    value={formData.expiry}
                    onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                    placeholder="MM/YY"
                    maxLength={5}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">CVC *</label>
                  <input
                    type="text"
                    required
                    value={formData.cvc}
                    onChange={(e) => setFormData({ ...formData, cvc: e.target.value })}
                    placeholder="123"
                    maxLength={4}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  />
                </div>
              </div>

              {/* Terms */}
              <div className="mb-6">
                <label className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    required
                    checked={formData.agreeTerms}
                    onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                    className="mt-1 w-4 h-4"
                  />
                  <span className="text-sm text-gray-700">
                    I agree to the{" "}
                    <Link href="/terms" className="text-green-700 hover:underline">
                      Terms & Conditions
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="text-green-700 hover:underline">
                      Privacy Policy
                    </Link>
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || !formData.agreeTerms}
                className="w-full bg-green-700 text-white py-4 rounded-lg font-bold text-lg hover:bg-green-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Processing..." : `Pay $${(deal.price / 100).toFixed(2)}`}
              </button>

              {/* Security Badge */}
              <div className="mt-4 text-center text-sm text-gray-500">
                🔒 Secured by Stripe • Your payment information is safe
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>

              {/* Deal Preview */}
              <div className="border-2 border-gray-200 rounded-lg p-4 mb-6">
                <img
                  src={deal.imageUrl}
                  alt={deal.title}
                  className="w-full h-32 object-cover rounded-lg mb-3"
                />
                <h3 className="font-bold mb-1">{deal.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{deal.merchantName}</p>
                <div className="flex items-center gap-2">
                  <span className="bg-yellow-400 text-black px-2 py-1 rounded text-xs font-bold">
                    {discountPercent}% OFF
                  </span>
                  <span className="text-xs text-gray-500">{deal.city}</span>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Original Price:</span>
                  <span className="line-through text-gray-500">
                    ${(deal.originalPrice / 100).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-green-700 font-semibold">
                  <span>Discount ({discountPercent}%):</span>
                  <span>-${savings.toFixed(2)}</span>
                </div>
                <div className="border-t-2 border-gray-200 pt-3 flex justify-between text-xl font-bold">
                  <span>Total:</span>
                  <span className="text-green-700">${(deal.price / 100).toFixed(2)}</span>
                </div>
              </div>

              {/* Savings Highlight */}
              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 mb-6">
                <div className="text-center">
                  <div className="text-sm text-green-700 font-semibold mb-1">
                    You're saving
                  </div>
                  <div className="text-3xl font-bold text-green-700">
                    ${savings.toFixed(2)}
                  </div>
                </div>
              </div>

              {/* What's Included */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold mb-3">What's Included:</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-700 mt-0.5">✓</span>
                    <span>Instant QR code delivery</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-700 mt-0.5">✓</span>
                    <span>Email confirmation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-700 mt-0.5">✓</span>
                    <span>Easy redemption at merchant</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-700 mt-0.5">✓</span>
                    <span>Valid until {new Date(deal.validUntil).toLocaleDateString()}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
