import * as functions from "firebase-functions";
import { db, admin } from "./init";

/** Haversine helper */
function km(a:{lat:number,lng:number}, b:{lat:number,lng:number}) {
  const R = 6371, dLat = (b.lat-a.lat)*Math.PI/180, dLng=(b.lng-a.lng)*Math.PI/180;
  const s1 = Math.sin(dLat/2), s2 = Math.sin(dLng/2);
  const c = 2 * Math.asin(Math.sqrt(s1*s1 + Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*s2*s2));
  return R*c;
}

/**
 * Callable: recommendNearby
 * Body: { lat:number, lng:number, radiusKm?:number }
 * Uses user taste tags to score deals; returns top matches within radius.
 */
export const recommendNearby = functions.https.onCall(async (data, ctx) => {
  const uid = ctx.auth?.uid;
  if (!uid) throw new functions.https.HttpsError("unauthenticated", "Sign in required");

  const { lat, lng, radiusKm = 15 } = data || {};
  if (typeof lat !== "number" || typeof lng !== "number")
    throw new functions.https.HttpsError("invalid-argument", "lat/lng required");

  const tasteSnap = await db.collection("users").doc(uid).collection("prefs").doc("taste").get();
  const tasteTags: string[] = (tasteSnap.data()?.tags || []).map((t: string) => t.toLowerCase());

  // MVP: fetch up to 200 deals (index later or use geofire in v2)
  const dealsSnap = await db.collection("deals").limit(200).get();
  const here = { lat, lng };

  const scored = dealsSnap.docs
    .map(d => ({ id: d.id, ...(d.data() as any) }))
    .filter(d => d.geo?.lat && d.geo?.lng)
    .map(d => {
      const dist = km(here, d.geo);
      const overlap = (d.tags || []).map((t:string)=>t.toLowerCase()).filter((t:string)=>tasteTags.includes(t)).length;
      // simple score: closer + more tag overlap
      const score = (overlap * 10) - dist; // tweak weights later
      return { ...d, distKm: dist, score };
    })
    .filter(d => d.distKm <= radiusKm)
    .sort((a,b)=>b.score - a.score)
    .slice(0, 20);

  return { deals: scored };
});

/**
 * Trigger: on order write → update taste + optional city ping
 * Requires orders to include { uid, tags: string[], city?: string }
 */
export const onOrderWrite = functions.firestore
  .document("orders/{orderId}")
  .onWrite(async (chg, ctx) => {
    const after = chg.after.exists ? chg.after.data() : null;
    if (!after) return;

    const { uid, tags = [], city } = after as any;
    if (!uid) return;

    // merge taste tags
    const tasteRef = db.collection("users").doc(uid).collection("prefs").doc("taste");
    await db.runTransaction(async (trx) => {
      const cur = (await trx.get(tasteRef)).data() || { tags: [] as string[] };
      const merged = Array.from(new Set([...(cur.tags||[]), ...tags])).slice(0, 50);
      trx.set(tasteRef, { tags: merged }, { merge: true });
    });

    // update lastCity (used for "new area" nudges)
    if (city) {
      await db.collection("users").doc(uid).set({ lastCity: city }, { merge: true });
    }
  });
