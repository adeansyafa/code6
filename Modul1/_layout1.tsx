import { Stack } from "expo-router";

export default function RootLayout1() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Menu Utama" }} />
      <Stack.Screen name="codelab2" options={{ title: "Codelab 2" }} />
      <Stack.Screen name="codelab3" options={{ title: "Codelab 3" }} />
      <Stack.Screen name="codelab4" options={{ title: "Codelab 4" }} />
    </Stack>
  );
}