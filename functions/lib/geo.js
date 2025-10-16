"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.onOrderWrite = exports.recommendNearby = void 0;
const functions = __importStar(require("firebase-functions"));
const init_1 = require("./init");
/** Haversine helper */
function km(a, b) {
    const R = 6371, dLat = (b.lat - a.lat) * Math.PI / 180, dLng = (b.lng - a.lng) * Math.PI / 180;
    const s1 = Math.sin(dLat / 2), s2 = Math.sin(dLng / 2);
    const c = 2 * Math.asin(Math.sqrt(s1 * s1 + Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * s2 * s2));
    return R * c;
}
/**
 * Callable: recommendNearby
 * Body: { lat:number, lng:number, radiusKm?:number }
 * Uses user taste tags to score deals; returns top matches within radius.
 */
exports.recommendNearby = functions.https.onCall(async (data, ctx) => {
    const uid = ctx.auth?.uid;
    if (!uid)
        throw new functions.https.HttpsError("unauthenticated", "Sign in required");
    const { lat, lng, radiusKm = 15 } = data || {};
    if (typeof lat !== "number" || typeof lng !== "number")
        throw new functions.https.HttpsError("invalid-argument", "lat/lng required");
    const tasteSnap = await init_1.db.collection("users").doc(uid).collection("prefs").doc("taste").get();
    const tasteTags = (tasteSnap.data()?.tags || []).map((t) => t.toLowerCase());
    // MVP: fetch up to 200 deals (index later or use geofire in v2)
    const dealsSnap = await init_1.db.collection("deals").limit(200).get();
    const here = { lat, lng };
    const scored = dealsSnap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .filter(d => d.geo?.lat && d.geo?.lng)
        .map(d => {
        const dist = km(here, d.geo);
        const overlap = (d.tags || []).map((t) => t.toLowerCase()).filter((t) => tasteTags.includes(t)).length;
        // simple score: closer + more tag overlap
        const score = (overlap * 10) - dist; // tweak weights later
        return { ...d, distKm: dist, score };
    })
        .filter(d => d.distKm <= radiusKm)
        .sort((a, b) => b.score - a.score)
        .slice(0, 20);
    return { deals: scored };
});
/**
 * Trigger: on order write → update taste + optional city ping
 * Requires orders to include { uid, tags: string[], city?: string }
 */
exports.onOrderWrite = functions.firestore
    .document("orders/{orderId}")
    .onWrite(async (chg, ctx) => {
    const after = chg.after.exists ? chg.after.data() : null;
    if (!after)
        return;
    const { uid, tags = [], city } = after;
    if (!uid)
        return;
    // merge taste tags
    const tasteRef = init_1.db.collection("users").doc(uid).collection("prefs").doc("taste");
    await init_1.db.runTransaction(async (trx) => {
        const cur = (await trx.get(tasteRef)).data() || { tags: [] };
        const merged = Array.from(new Set([...(cur.tags || []), ...tags])).slice(0, 50);
        trx.set(tasteRef, { tags: merged }, { merge: true });
    });
    // update lastCity (used for "new area" nudges)
    if (city) {
        await init_1.db.collection("users").doc(uid).set({ lastCity: city }, { merge: true });
    }
});
