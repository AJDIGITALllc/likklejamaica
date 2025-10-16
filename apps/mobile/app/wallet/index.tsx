import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, RefreshControl, ScrollView } from "react-native";
import { httpsCallable, getFunctions } from "firebase/functions";

export default function WalletScreen() {
  const [bal, setBal] = useState<number>(0);
  const [refreshing, setRefreshing] = useState(false);
  const fx = getFunctions();
  
  const refresh = async () => {
    setRefreshing(true);
    try {
      const res: any = await httpsCallable(fx, "walletBalance")();
      setBal(res.data.balanceCents || 0);
    } catch (error) {
      console.error("Error fetching wallet balance:", error);
    } finally {
      setRefreshing(false);
    }
  };
  
  useEffect(() => { refresh(); }, []);
  
  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={refresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.title}>My Wallet</Text>
      </View>
      
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Available Balance</Text>
        <Text style={styles.balanceAmount}>${(bal/100).toFixed(2)}</Text>
        <Text style={styles.balanceSubtext}>Use credits on your next purchase</Text>
      </View>
      
      <TouchableOpacity style={styles.refreshButton} onPress={refresh}>
        <Text style={styles.refreshButtonText}>Refresh Balance</Text>
      </TouchableOpacity>
      
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>💰 How it works</Text>
        <Text style={styles.infoText}>• Earn credits through referrals</Text>
        <Text style={styles.infoText}>• Get bonus credits on special deals</Text>
        <Text style={styles.infoText}>• Credits applied automatically at checkout</Text>
      </View>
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
  balanceCard: {
    backgroundColor: "#FFFFFF",
    margin: 16,
    padding: 24,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  balanceLabel: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 48,
    fontWeight: "700",
    color: "#007847",
    marginBottom: 8,
  },
  balanceSubtext: {
    fontSize: 14,
    color: "#9CA3AF",
  },
  refreshButton: {
    backgroundColor: "#FED100",
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 16,
  },
  refreshButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000000",
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    margin: 16,
    padding: 20,
    borderRadius: 12,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
    color: "#111827",
  },
  infoText: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 8,
    lineHeight: 20,
  },
});
