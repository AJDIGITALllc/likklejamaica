import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet, RefreshControl } from "react-native";
import { collection, query, where, orderBy, getDocs } from "firebase/firestore";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

type Transaction = {
  type: string;
  amountCents: number;
  reason?: string;
  createdAt: any;
};

export default function TransactionsScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    setLoading(true);
    try {
      const uid = getAuth().currentUser?.uid;
      if (!uid) return;

      const db = getFirestore();
      const q = query(
        collection(db, "wallet_tx"),
        where("uid", "==", uid),
        orderBy("createdAt", "desc")
      );
      
      const snapshot = await getDocs(q);
      const txs = snapshot.docs.map(doc => doc.data() as Transaction);
      setTransactions(txs);
    } catch (error) {
      console.error("Error loading transactions:", error);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "welcome": return "🎉";
      case "referral_earned": return "👥";
      case "referral_bonus": return "🎁";
      case "first_purchase": return "🏆";
      case "spend": return "💳";
      case "campaign": return "🚀";
      default: return "💰";
    }
  };

  const getLabel = (type: string) => {
    switch (type) {
      case "welcome": return "Welcome Bonus";
      case "referral_earned": return "Referral Earned";
      case "referral_bonus": return "Referral Bonus";
      case "first_purchase": return "First Purchase Bonus";
      case "spend": return "Credits Used";
      case "campaign": return "Promotion";
      default: return "Transaction";
    }
  };

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={loadTransactions} />}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Transactions</Text>
        <Text style={styles.subtitle}>Your credit history 📊</Text>
      </View>

      {!loading && transactions.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>💸</Text>
          <Text style={styles.emptyTitle}>No Transactions Yet</Text>
          <Text style={styles.emptyText}>Start earning credits!</Text>
        </View>
      ) : (
        <View style={styles.list}>
          {transactions.map((tx, i) => (
            <View key={i} style={styles.item}>
              <View style={styles.itemLeft}>
                <Text style={styles.icon}>{getIcon(tx.type)}</Text>
                <View>
                  <Text style={styles.itemLabel}>{getLabel(tx.type)}</Text>
                  {tx.reason && <Text style={styles.itemReason}>{tx.reason}</Text>}
                  <Text style={styles.itemDate}>Recently</Text>
                </View>
              </View>
              <Text style={tx.type === "spend" ? styles.amountNegative : styles.amountPositive}>
                {tx.type === "spend" ? "-" : "+"}${(tx.amountCents / 100).toFixed(2)}
              </Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    backgroundColor: "#007847",
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  subtitle: {
    fontSize: 16,
    color: "#E5E7EB",
    marginTop: 4,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: "#6B7280",
  },
  list: {
    padding: 16,
    gap: 12,
  },
  item: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  icon: {
    fontSize: 28,
  },
  itemLabel: {
    fontSize: 16,
    fontWeight: "600",
  },
  itemReason: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 2,
  },
  itemDate: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 4,
  },
  amountPositive: {
    fontSize: 20,
    fontWeight: "700",
    color: "#007847",
  },
  amountNegative: {
    fontSize: 20,
    fontWeight: "700",
    color: "#DC2626",
  },
});
