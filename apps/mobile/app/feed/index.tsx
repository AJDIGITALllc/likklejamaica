import React, { useEffect, useState } from "react";
import { ScrollView, RefreshControl, Text, View, StyleSheet } from "react-native";
import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
import { httpsCallable, getFunctions } from "firebase/functions";
import { getFirestore } from "firebase/firestore";
import FeedDealCard from "../../components/FeedDealCard";
import FeedCarousel from "../../components/FeedCarousel";

type Row = { type: "deal"; deal: any } | { type: "carousel"; items: any[] };

export default function FeedScreen() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const fx = getFunctions();
  const db = getFirestore();

  const loadFeed = async () => {
    setLoading(true);
    try {
      const dealsSnap = await getDocs(
        query(collection(db, "deals"), orderBy("createdAt", "desc"), limit(40))
      );
      const deals = dealsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
      
      const fn = httpsCallable(fx, "getPartnerCarousel");
      const car = await fn({ limit: 10 });
      const items = (car.data as any)?.items ?? [];

      const out: Row[] = [];
      const N = 6;
      deals.forEach((deal, i) => {
        out.push({ type: "deal", deal });
        if ((i + 1) % N === 0 && items.length > 0) {
          out.push({ type: "carousel", items });
        }
      });
      
      setRows(out);
    } catch (error) {
      console.error("Error loading feed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFeed();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadFeed();
    setRefreshing(false);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>Loading feed...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Discover Deals 🔥</Text>
        <Text style={styles.subtitle}>Your personalized feed</Text>
        
        {rows.map((r, i) =>
          r.type === "deal" ? (
            <FeedDealCard key={r.deal.id} deal={r.deal} />
          ) : (
            <FeedCarousel key={`c-${i}`} items={r.items} />
          )
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#f7f7f7" },
  content: { padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { fontSize: 18 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 4 },
  subtitle: { fontSize: 16, color: "#666", marginBottom: 16 },
});
