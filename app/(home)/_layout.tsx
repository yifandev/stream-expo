import ChatProvider from "@/providers/ChatProvider";

import { Stack } from "expo-router";
import React from "react";

export default function LayoutHome() {
  return (
    <ChatProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: "white",
          },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="channel" />
      </Stack>
    </ChatProvider>
  );
}
