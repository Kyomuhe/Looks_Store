import { Stack } from "expo-router";
import { LooksProvider } from "../hooks/useLooksStore";

export default function RootLayout() {
  return (
    <LooksProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </LooksProvider>
  );
}
