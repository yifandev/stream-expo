import { Stack } from "expo-router";
import React from "react";

export default function LayOutAuth() {
  return (
    <Stack
      screenOptions={{
        contentStyle: {
          backgroundColor: "white",
        },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="login"
        options={{
          headerTitle: "Masukan Akun Anda",
        }}
      />
      <Stack.Screen
        name="signup"
        options={{
          headerTitle: "Buat Akun Anda",
        }}
      />
    </Stack>
  );
}
