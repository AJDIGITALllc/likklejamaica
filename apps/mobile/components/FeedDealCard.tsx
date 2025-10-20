import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Share } from "react-native";
import { httpsCallable, getFunctions } from "firebase/functions";
import ReviewModal from "./ReviewModal";

export default function FeedDealCard({ deal }: { deal: any }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(deal.likeCount || 0);
  const [showReview, setShowReview] = useState(false);
  const fx = getFunctions();

  const toggleLike = async () => {
    setLiked((v) => !v);
    setLikeCount((n: number) => n + (liked ? -1 : +1));
    await httpsCallable(fx, "toggleLike")({ dealId: deal.id });
  };

  const shareDeal = async () => {
    try {
      await Share.share({ message: `${deal.title} — ${deal.subtitle || ""}` });
    } catch {}
    await httpsCallable(fx, "recordShare")({ dealId: deal.id, channel: "native-share" });
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{deal.title}</Text>
      {deal.image && <Image source={{ uri: deal.image }} style={styles.image} />}
      <Text style={styles.subtitle}>{deal.subtitle}</Text>

      <View style={styles.row}>
        <TouchableOpacity onPress={toggleLike}>
          <Text style={styles.btn}>{liked ? "♥" : "♡"} {likeCount}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={shareDeal}>
          <Text style={styles.btn}>↗ Share</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setShowReview(true)}>
          <Text style={styles.btn}>✎ Review</Text>
        </TouchableOpacity>
        <Text style={styles.meta}>
          ★ {deal?.reviewStats?.avg?.toFixed?.(1) ?? "—"} ({deal?.reviewStats?.count ?? 0})
        </Text>
      </View>

      <ReviewModal
        visible={showReview}
        onClose={() => setShowReview(false)}
        dealId={deal.id}
        onSubmitted={() => {}}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    elevation: 2,
  },
  title: { fontSize: 18, fontWeight: "600" },
  subtitle: { fontSize: 14, color: "#666", marginTop: 4 },
  image: { height: 180, borderRadius: 12, marginTop: 8 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
    gap: 12,
    flexWrap: "wrap",
  },
  btn: { fontSize: 16 },
  meta: { fontSize: 14, color: "#999" },
});
