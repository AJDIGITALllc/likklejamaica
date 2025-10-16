import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Linking, StyleSheet } from "react-native";
import * as Location from "expo-location";
import { getFunctions, httpsCallable } from "firebase/functions";

type Deal = {
  id: string; 
  title: string; 
  distKm: number;
  priceCents?: number;
  delivery?: { 
    pickup?: boolean; 
    providers?: { name:"doordash"|"uber_eats"; orderUrl:string }[] 
  }
};

export default function GeoNudge({ goToDeal }: { goToDeal:(id:string)=>void }) {
  const [deal, setDeal] = useState<Deal | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          setLoading(false);
          return;
        }
        
        const pos = await Location.getCurrentPositionAsync({});
        const fn = httpsCallable(getFunctions(), "recommendNearby");
        const res: any = await fn({ 
          lat: pos.coords.latitude, 
          lng: pos.coords.longitude, 
          radiusKm: 15 
        });
        
        if (res.data?.deals?.length) {
          setDeal(res.data.deals[0]);
        }
      } catch (error) {
        console.log("Geo nudge error:", error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading || !deal) return null;

  const price = deal.priceCents ? `$${(deal.priceCents / 100).toFixed(2)}` : "";

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.emoji}>📍</Text>
        <View>
          <Text style={styles.title}>Nearby pick for you!</Text>
          <Text style={styles.distance}>{deal.distKm.toFixed(1)} km away</Text>
        </View>
      </View>
      
      <Text style={styles.dealTitle}>{deal.title}</Text>
      {price && <Text style={styles.price}>{price}</Text>}
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.primaryButton}
          onPress={() => goToDeal(deal.id)}
        >
          <Text style={styles.primaryButtonText}>View Deal</Text>
        </TouchableOpacity>
        
        {deal.delivery?.pickup && (
          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={() => goToDeal(deal.id)}
          >
            <Text style={styles.secondaryButtonText}>🏪 Pickup</Text>
          </TouchableOpacity>
        )}
        
        {deal.delivery?.providers?.map((p, i) => (
          <TouchableOpacity 
            key={i}
            style={styles.secondaryButton}
            onPress={() => Linking.openURL(p.orderUrl)}
          >
            <Text style={styles.secondaryButtonText}>
              {p.name === "doordash" ? "🚗 DoorDash" : "🚕 Uber Eats"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFF7E5",
    borderColor: "#F6D087",
    borderWidth: 2,
    padding: 16,
    borderRadius: 12,
    marginVertical: 12,
    marginHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  emoji: {
    fontSize: 24,
  },
  title: {
    fontWeight: "700",
    fontSize: 16,
    color: "#1F2937",
  },
  distance: {
    fontSize: 12,
    color: "#6B7280",
  },
  dealTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#007847",
    marginBottom: 12,
  },
  buttonContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  primaryButton: {
    backgroundColor: "#007847",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    minWidth: 100,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    textAlign: "center",
  },
  secondaryButton: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D1D5DB",
    borderWidth: 2,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    minWidth: 100,
  },
  secondaryButtonText: {
    color: "#1F2937",
    fontWeight: "600",
    textAlign: "center",
  },
});
