import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import Toast from "react-native-toast-message";
import toastConfig from "../src/config/toastConfig";

export default function RootLayout() {
  return (
    <>
      <StatusBar
        barStyle="light-content"
        hidden={false}
        backgroundColor="#001d24"
        translucent={true}
      />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(main)" />
      </Stack>
      <Toast config={toastConfig} position="top" topOffset={60} />{" "}
    </>
  );
}
