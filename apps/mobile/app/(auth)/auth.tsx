import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { auth } from "../lib/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
/**
 * @file This file defines the authentication screen for the mobile application.
 * It provides a user interface for signing up, signing in, and signing out.
 */

/**
 * The authentication screen component.
 *
 * @remarks
 * This component provides a simple form for users to enter their email and password.
 * It includes buttons for signing up, signing in, and signing out.
 *
 * @returns {JSX.Element} The authentication screen component.
 */
export default function AuthScreen() {
  const [email, setEmail] = useState("test@example.com");
  const [pass, setPass] = useState("password123");
  const [msg, setMsg] = useState("");

  const up = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, pass);
      setMsg("signed up");
    } catch (e: any) {
      setMsg(e.message);
    }
  };
  const signIn = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      setMsg("signed in");
    } catch (e: any) {
      setMsg(e.message);
    }
  };
  const signOutNow = async () => {
    await signOut(auth);
    setMsg("signed out");
  };

  return (
    <View style={{ padding: 16, gap: 8 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>Auth</Text>
      <TextInput
        placeholder="email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={{ borderWidth: 1, padding: 8 }}
      />
      <TextInput
        placeholder="password"
        value={pass}
        onChangeText={setPass}
        secureTextEntry
        style={{ borderWidth: 1, padding: 8 }}
      />
      <Button title="Sign Up" onPress={up} />
      <Button title="Sign In" onPress={signIn} />
      <Button title="Sign Out" onPress={signOutNow} />
      <Text>{msg}</Text>
    </View>
  );
}
