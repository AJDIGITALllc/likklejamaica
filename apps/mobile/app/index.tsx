import { Link } from "expo-router";
import { View, Text } from "react-native";
/**
 * @file This file defines the home screen for the mobile application.
 * It serves as the main entry point and provides navigation to other screens.
 */

/**
 * The home screen component for the mobile application.
 *
 * @remarks
 * This component displays the title of the application and provides links
 * to the authentication screen and the deal creation screen.
 *
 * @returns {JSX.Element} The home screen component.
 */
export default function Home() {
  return (
    <View style={{ padding: 16, gap: 8 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>
        Likkle Jamaica (Mobile)
      </Text>
      <Link href="/(auth)/auth">Auth</Link>
      <Link href="/merchant/new">Create Deal</Link>
    </View>
  );
}
