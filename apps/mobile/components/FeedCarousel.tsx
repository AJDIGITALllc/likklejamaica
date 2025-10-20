import React from "react";
import { FlatList, Image, Text, TouchableOpacity, View, StyleSheet } from "react-native";

export default function FeedCarousel({ items }: { items: any[] }) {
  if (!items || items.length === 0) return null;
  
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Discover Local Partners 🇯🇲</Text>
      <FlatList
        data={items}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            {item.media?.url && (
              <Image source={{ uri: item.media.url }} style={styles.image} />
            )}
            <Text style={styles.title}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 16 },
  header: { fontWeight: "700", fontSize: 18, marginBottom: 8 },
  card: {
    width: 200,
    marginRight: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 8,
    elevation: 2,
  },
  image: { width: "100%", height: 100, borderRadius: 8 },
  title: { fontSize: 14, marginTop: 8, fontWeight: "500" },
});
