import { Link } from "expo-router";
import { StyleSheet } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
/**
 * @file This file defines the Modal screen for the mobile application.
 * It displays a simple modal with a title and a link to the home screen.
 */

/**
 * The Modal screen component.
 *
 * @remarks
 * This component is a simple modal screen that displays a title and a link to dismiss the modal and return to the home screen.
 *
 * @returns {JSX.Element} The Modal screen component.
 */
export default function ModalScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">This is a modal</ThemedText>
      <Link href="/" dismissTo style={styles.link}>
        <ThemedText type="link">Go to home screen</ThemedText>
      </Link>
    </ThemedView>
  );
}
/**
 * The styles for the Modal screen.
 */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
