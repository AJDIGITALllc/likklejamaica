import { Stack } from "expo-router";
/**
 * @file This file defines the root layout for the mobile application.
 * It uses the Stack navigator from expo-router to manage the navigation stack.
 */

/**
 * The root layout component for the mobile application.
 *
 * @remarks
 * This component sets up the navigation stack for the entire application.
 * All other screens will be rendered within this stack.
 *
 * @returns {JSX.Element} The root layout component.
 */
export default function Layout() {
  return <Stack />;
}
