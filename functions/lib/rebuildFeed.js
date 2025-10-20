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
exports.rebuildFeed = void 0;
const functions = __importStar(require("firebase-functions"));
const admin = __importStar(require("firebase-admin"));
const db = admin.firestore();
exports.rebuildFeed = functions.https.onRequest(async (req, res) => {
    const uid = req.query.uid || '';
    if (!uid) {
        res.status(400).send('uid required');
        return;
    }
    const clips = await db.collection('clips')
        .orderBy('score', 'desc').orderBy('createdAt', 'desc').limit(100).get();
    const feedCol = db.collection(`feeds/${uid}/items`);
    const old = await feedCol.get();
    const batch = db.batch();
    old.forEach((d) => batch.delete(d.ref));
    clips.docs.forEach((doc, i) => {
        batch.set(feedCol.doc(doc.id), {
            clipId: doc.id, rank: i, score: doc.get('score') ?? 0, isAd: false,
            createdAt: doc.get('createdAt') ?? admin.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
    });
    await batch.commit();
    res.send('ok');
});
