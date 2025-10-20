"use client";
import { useState } from "react";
import { httpsCallable, getFunctions } from "firebase/functions";
import Navigation from "@/components/Navigation";

export default function CampaignsPage() {
  const [campaignName, setCampaignName] = useState("");
  const [amountDollars, setAmountDollars] = useState("5.00");
  const [reason, setReason] = useState("");
  const [targetType, setTargetType] = useState<"all" | "custom">("all");
  const [userIds, setUserIds] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  // Push notification state
  const [pushTitle, setPushTitle] = useState("");
  const [pushBody, setPushBody] = useState("");
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("12:00");

  const launchCampaign = async () => {
    setLoading(true);
    setResult(null);
    
    try {
      const amountCents = Math.round(parseFloat(amountDollars) * 100);
      const targetUserIds = targetType === "all" 
        ? await getAllUserIds() 
        : userIds.split(",").map(id => id.trim()).filter(Boolean);

      if (targetUserIds.length === 0) {
        setResult({ error: "No users to target" });
        return;
      }

      const fx = getFunctions();
      const res: any = await httpsCallable(fx, "awardCampaignCredits")({
        campaignId: `campaign_${Date.now()}`,
        userIds: targetUserIds,
        amountCents,
        reason: reason || `${campaignName} - Credits awarded`,
      });

      setResult({ 
        success: true, 
        message: `Awarded $${amountDollars} to ${res.data.awarded} users!` 
      });
      
      // Reset form
      setCampaignName("");
      setReason("");
      setUserIds("");
    } catch (error: any) {
      setResult({ error: error.message });
    } finally {
      setLoading(false);
    }
  };

  const schedulePush = async () => {
    setLoading(true);
    setResult(null);
    
    try {
      if (!pushTitle || !pushBody) {
        setResult({ error: "Title and body required for push notification" });
        return;
      }

      const scheduledFor = scheduleDate 
        ? new Date(`${scheduleDate}T${scheduleTime}:00`).toISOString()
        : new Date().toISOString(); // Send immediately if no date

      const fx = getFunctions();
      const res: any = await httpsCallable(fx, "schedulePushNotification")({
        title: pushTitle,
        body: pushBody,
        scheduledFor,
        targetUserIds: null, // Send to all users
        campaignId: campaignName,
      });

      setResult({ 
        success: true, 
        message: `Push notification ${scheduleDate ? "scheduled" : "queued"} successfully!`,
        scheduleId: res.data.scheduleId 
      });
      
      // Reset form
      setPushTitle("");
      setPushBody("");
      setScheduleDate("");
    } catch (error: any) {
      setResult({ error: error.message });
    } finally {
      setLoading(false);
    }
  };

  const getAllUserIds = async (): Promise<string[]> => {
    // In production, fetch from Firestore
    // For now, return demo user IDs
    return ["demo-user-1", "demo-user-2"];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-700 to-yellow-400 rounded-lg p-8 mb-8 text-white">
          <h1 className="text-3xl font-bold mb-2">Campaign Manager 🚀</h1>
          <p className="opacity-90">Launch promotional campaigns and push notifications</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Credit Campaign */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6">💰 Credit Campaign</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Campaign Name</label>
                <input 
                  type="text"
                  value={campaignName}
                  onChange={(e) => setCampaignName(e.target.value)}
                  placeholder="e.g., Weekend Bonus"
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-green-700 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Credit Amount (USD)</label>
                <input 
                  type="number"
                  step="0.01"
                  value={amountDollars}
                  onChange={(e) => setAmountDollars(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-green-700 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Reason/Message</label>
                <input 
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Thank you for being awesome!"
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-green-700 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Target Users</label>
                <div className="flex gap-4 mb-2">
                  <label className="flex items-center gap-2">
                    <input 
                      type="radio" 
                      checked={targetType === "all"}
                      onChange={() => setTargetType("all")}
                    />
                    <span>All Users</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input 
                      type="radio" 
                      checked={targetType === "custom"}
                      onChange={() => setTargetType("custom")}
                    />
                    <span>Specific Users</span>
                  </label>
                </div>
                {targetType === "custom" && (
                  <textarea 
                    value={userIds}
                    onChange={(e) => setUserIds(e.target.value)}
                    placeholder="user-id-1, user-id-2, user-id-3"
                    rows={3}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-green-700 outline-none"
                  />
                )}
              </div>

              <button 
                onClick={launchCampaign}
                disabled={loading || !campaignName}
                className="w-full bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Launching..." : "Launch Campaign"}
              </button>
            </div>
          </div>

          {/* Push Notification */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6">📱 Push Notification</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Notification Title</label>
                <input 
                  type="text"
                  value={pushTitle}
                  onChange={(e) => setPushTitle(e.target.value)}
                  placeholder="Flash Sale! 🔥"
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-green-700 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Message</label>
                <textarea 
                  value={pushBody}
                  onChange={(e) => setPushBody(e.target.value)}
                  placeholder="50% off all jerk chicken deals today only!"
                  rows={3}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-green-700 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Schedule (Optional)</label>
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    type="date"
                    value={scheduleDate}
                    onChange={(e) => setScheduleDate(e.target.value)}
                    className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-green-700 outline-none"
                  />
                  <input 
                    type="time"
                    value={scheduleTime}
                    onChange={(e) => setScheduleTime(e.target.value)}
                    className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-green-700 outline-none"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Leave blank to send immediately</p>
              </div>

              <button 
                onClick={schedulePush}
                disabled={loading || !pushTitle || !pushBody}
                className="w-full bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Scheduling..." : scheduleDate ? "Schedule Push" : "Send Now"}
              </button>
            </div>
          </div>
        </div>

        {/* Result Message */}
        {result && (
          <div className={`mt-8 p-6 rounded-lg ${result.error ? "bg-red-50 border-2 border-red-300" : "bg-green-50 border-2 border-green-300"}`}>
            <h3 className="font-bold text-lg mb-2">
              {result.error ? "❌ Error" : "✅ Success"}
            </h3>
            <p className="text-gray-700">{result.error || result.message}</p>
            {result.scheduleId && (
              <p className="text-sm text-gray-600 mt-2">Schedule ID: {result.scheduleId}</p>
            )}
          </div>
        )}

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">🎯 Quick Campaign Ideas</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border-2 border-gray-200 rounded-lg p-4 hover:border-green-700 transition cursor-pointer">
              <div className="text-2xl mb-2">🎉</div>
              <div className="font-semibold">Weekend Bonus</div>
              <div className="text-sm text-gray-600">Award $5 to all users</div>
            </div>
            <div className="border-2 border-gray-200 rounded-lg p-4 hover:border-green-700 transition cursor-pointer">
              <div className="text-2xl mb-2">🏆</div>
              <div className="font-semibold">Top Spenders</div>
              <div className="text-sm text-gray-600">Reward loyal customers</div>
            </div>
            <div className="border-2 border-gray-200 rounded-lg p-4 hover:border-green-700 transition cursor-pointer">
              <div className="text-2xl mb-2">🎁</div>
              <div className="font-semibold">Birthday Bonus</div>
              <div className="text-sm text-gray-600">$10 credit on birthdays</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
