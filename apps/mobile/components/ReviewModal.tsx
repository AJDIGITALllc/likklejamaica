import React, { useState } from "react";
import { Modal, View, Text, TouchableOpacity, TextInput, StyleSheet } from "react-native";
import { httpsCallable, getFunctions } from "firebase/functions";

export default function ReviewModal({
  visible,
  onClose,
  dealId,
  onSubmitted,
}: {
  visible: boolean;
  onClose: () => void;
  dealId: string;
  onSubmitted?: () => void;
}) {
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const fx = getFunctions();

  const submit = async () => {
    try {
      setBusy(true);
      await httpsCallable(fx, "addReview")({ dealId, rating, text });
      setText("");
      setRating(5);
      onSubmitted?.();
      onClose();
    } catch (error) {
      console.error("Error submitting review:", error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <Text style={styles.title}>Rate this deal</Text>
          <View style={styles.stars}>
            {[1, 2, 3, 4, 5].map((n) => (
              <TouchableOpacity key={n} onPress={() => setRating(n)}>
                <Text style={[styles.star, n <= rating ? styles.starOn : styles.starOff]}>
                  {n <= rating ? "★" : "☆"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Add a quick review (optional)"
            multiline
            style={styles.input}
          />
          <View style={styles.row}>
            <TouchableOpacity onPress={onClose} style={[styles.btn, styles.ghost]} disabled={busy}>
              <Text>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={submit} style={styles.btn} disabled={busy}>
              <Text style={{ color: "#fff" }}>{busy ? "Submitting..." : "Submit"}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "flex-end" },
  sheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 16,
  },
  title: { fontSize: 18, fontWeight: "700" },
  stars: { flexDirection: "row", marginTop: 12, gap: 8 },
  star: { fontSize: 28 },
  starOn: { color: "#f5a623" },
  starOff: { color: "#ccc" },
  input: {
    marginTop: 12,
    minHeight: 80,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
  },
  row: { flexDirection: "row", justifyContent: "flex-end", gap: 12, marginTop: 12 },
  btn: {
    backgroundColor: "#111827",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  ghost: { backgroundColor: "#eee" },
});
