"use client";
import { useEffect, useState } from "react";
import { httpsCallable, getFunctions } from "firebase/functions";
import Navigation from "@/components/Navigation";

export default function ReferralsPage() {
  const [code, setCode] = useState<string>("");
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadReferralData();
  }, []);

  const loadReferralData = async () => {
    setLoading(true);
    try {
      const fx = getFunctions();
      
      // Get or create referral code
      const codeRes: any = await httpsCallable(fx, "generateReferralCode")();
      setCode(codeRes.data.code);

      // Get referral stats
      const statsRes: any = await httpsCallable(fx, "getReferralStats")();
      setStats(statsRes.data);
    } catch (error) {
      console.error("Error loading referral data:", error);
    } finally {
      setLoading(false);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareUrl = `${window.location.origin}/signup?ref=${code}`;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-yellow-400 to-green-700 rounded-lg p-8 mb-8 text-white">
          <h1 className="text-3xl font-bold mb-2">Invite Friends, Earn Credits! 🎁</h1>
          <p className="opacity-90">Both you and your friend get $5.00 in credits</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="text-xl">Loading...</div>
          </div>
        ) : (
          <>
            {/* Referral Code Card */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold mb-4">Your Referral Code</h2>
              
              <div className="bg-gray-100 rounded-lg p-6 mb-4">
                <div className="text-center">
                  <div className="text-sm text-gray-600 mb-2">Share this code</div>
                  <div className="text-4xl font-bold text-green-700 mb-4 tracking-wider">{code}</div>
                  <button 
                    onClick={copyCode}
                    className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition"
                  >
                    {copied ? "✓ Copied!" : "Copy Code"}
                  </button>
                </div>
              </div>

              <div className="text-sm text-gray-600 text-center mb-4">Or share this link:</div>
              <div className="bg-gray-100 rounded-lg p-3 mb-4 flex items-center gap-2">
                <input 
                  type="text" 
                  value={shareUrl}
                  readOnly
                  className="flex-1 bg-transparent text-sm outline-none"
                />
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(shareUrl);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="text-green-700 font-semibold text-sm"
                >
                  Copy
                </button>
              </div>
            </div>

            {/* Stats Card */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold mb-6">Your Referral Stats</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-50 rounded-lg p-6">
                  <div className="text-sm text-gray-600 mb-1">Total Referrals</div>
                  <div className="text-4xl font-bold text-green-700">{stats?.totalReferrals || 0}</div>
                </div>
                <div className="bg-yellow-50 rounded-lg p-6">
                  <div className="text-sm text-gray-600 mb-1">Total Earned</div>
                  <div className="text-4xl font-bold text-green-700">
                    ${((stats?.totalEarnedCents || 0) / 100).toFixed(2)}
                  </div>
                </div>
              </div>

              {stats?.referrals && stats.referrals.length > 0 && (
                <div>
                  <h3 className="font-bold mb-3">Recent Referrals</h3>
                  <div className="space-y-2">
                    {stats.referrals.slice(0, 5).map((ref: any, i: number) => (
                      <div key={i} className="border-2 border-gray-200 rounded-lg p-3 flex justify-between items-center">
                        <div>
                          <div className="text-sm text-gray-600">Referral #{stats.totalReferrals - i}</div>
                          <div className="text-xs text-gray-500">
                            {ref.date?.toDate ? new Date(ref.date.toDate()).toLocaleDateString() : "Recently"}
                          </div>
                        </div>
                        <div className="text-lg font-bold text-green-700">
                          +${(ref.earnedCents / 100).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* How It Works */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">💡 How It Works</h2>
              <ol className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="bg-green-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
                  <span className="text-gray-700">Share your unique referral code with friends</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-green-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
                  <span className="text-gray-700">Your friend signs up using your code</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-green-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
                  <span className="text-gray-700">You both get $5.00 in credits instantly!</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-green-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">4</span>
                  <span className="text-gray-700">Use credits on any deal - no limits!</span>
                </li>
              </ol>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
