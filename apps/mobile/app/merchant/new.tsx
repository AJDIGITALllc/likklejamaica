import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { auth, db } from "../lib/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
/**
 * @file This file defines the screen for creating a new deal.
 * It provides a form for merchants to enter the details of a new deal.
 */

/**
 * The New Deal screen component.
 *
 * @remarks
 * This component provides a form for merchants to create a new deal.
 * It includes fields for the deal title and price, and a button to save the deal.
 *
 * @returns {JSX.Element} The New Deal screen component.
 */
export default function NewDeal() {
  const [title, setTitle] = useState("Jerk Chicken Plate");
  const [price, setPrice] = useState("12.00");
  const [msg, setMsg] = useState("");

  const save = async () => {
    try {
      if (!auth.currentUser) throw new Error("Sign in first");
      const cents = Math.round(parseFloat(price || "0") * 100);
      await addDoc(collection(db, "deals"), {
        title,
        price: cents,
        active: true,
        merchantId: auth.currentUser.uid,
        createdAt: serverTimestamp(),
      });
      setMsg("Saved");
    } catch (e: any) {
      setMsg(e.message);
    }
  };

  return (
    <View style={{ padding: 16, gap: 8 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>New Deal</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, padding: 8 }}
      />
      <TextInput
        value={price}
        onChangeText={setPrice}
        keyboardType="decimal-pad"
        style={{ borderWidth: 1, padding: 8 }}
      />
      <Button title="Save" onPress={save} />
      <Text>{msg}</Text>
    </View>
  );
}
