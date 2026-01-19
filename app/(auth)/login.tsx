import { FormInput } from "@/components/FormInput";
import { PasswordInput } from "@/components/PassowrdInput";
import { useLoginForm } from "@/hooks/useAuthForm";
import { supabase } from "@/lib/supabase";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Controller } from "react-hook-form";
import {
  ActivityIndicator,
  Alert,
  AppState,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { SafeAreaView } from "react-native-safe-area-context";

AppState.addEventListener("change", (state) => {
  if (state === "active") {
    supabase.auth.startAutoRefresh();
  } else {
    supabase.auth.stopAutoRefresh();
  }
});

export default function LoginScreen() {
  const [loading, setLoading] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useLoginForm();

  async function signInWithEmail(data: { email: string; password: string }) {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (error) Alert.alert("Login Error", error.message);
    setLoading(false);
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAwareScrollView bottomOffset={20}>
        <View className="flex-1 justify-center">
          {/* Form Container */}
          <View className="bg-white rounded-3xl px-4">
            {/* Email Input */}

            <View className="mb-8">
              <Text className="text-sm font-semibold text-gray-700 mb-3 tracking-wide">
                EMAIL ADDRESS
              </Text>
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View className="relative">
                    <View className="absolute left-4 top-0 bottom-0 justify-center z-10">
                      <Ionicons
                        name="mail"
                        size={20}
                        color={errors.email ? "#f43f5e" : "#6b7280"}
                      />
                    </View>
                    <FormInput
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      placeholder="you@example.com"
                      error={!!errors.email}
                      loading={loading}
                      keyboardType="email-address"
                      className="pl-12"
                    />
                  </View>
                )}
              />
              {errors.email && (
                <Text className="text-rose-600 text-sm mt-2 font-medium ml-1">
                  {errors.email.message}
                </Text>
              )}
            </View>

            {/* Password Input */}

            <View className="mb-10">
              <View className="flex-row justify-between items-center mb-3">
                <Text className="text-sm font-semibold text-gray-700 tracking-wide">
                  PASSWORD
                </Text>
              </View>
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View className="relative">
                    <View className="absolute left-4 top-0 bottom-0 justify-center z-10">
                      <Ionicons
                        name="lock-closed"
                        size={20}
                        color={errors.password ? "#f43f5e" : "#6b7280"}
                      />
                    </View>
                    <PasswordInput
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      placeholder="••••••••"
                      error={!!errors.password}
                      loading={loading}
                      secureTextEntry={!passwordVisible}
                      onToggleVisibility={() =>
                        setPasswordVisible(!passwordVisible)
                      }
                      className="pl-12" // Konsisten dengan email input
                    />
                  </View>
                )}
              />
              {errors.password && (
                <Text className="text-rose-600 text-sm mt-2 font-medium ml-1">
                  {errors.password.message}
                </Text>
              )}
            </View>

            {/* Sign In Button */}
            <TouchableOpacity
              className={`
              bg-indigo-400 
              rounded-xl py-4 items-center justify-center mb-8
              ${loading ? "opacity-90" : "active:opacity-95 active:scale-[0.99]"}
              shadow-lg shadow-indigo-500/25
              border border-indigo-700/20
            `}
              onPress={handleSubmit(signInWithEmail)}
              disabled={loading}
              activeOpacity={0.9}
            >
              {loading ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <Text className="text-white text-lg font-semibold tracking-wide">
                  Sign In
                </Text>
              )}
            </TouchableOpacity>

            {/* Sign Up Link */}
            <View className="flex-row justify-center pt-4 border-t border-gray-100">
              <Text className="text-gray-600">Don't have an account? </Text>
              <TouchableOpacity
                onPress={() => router.push("/signup")}
                disabled={loading}
              >
                <Text className="text-indigo-600 font-semibold">
                  Create Account
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer */}
          <View className="mt-12 px-4">
            <Text className="text-center text-gray-400 text-xs leading-5">
              By continuing, you agree to our{" "}
              <Text className="text-gray-600 font-medium">
                Terms of Service
              </Text>{" "}
              and{" "}
              <Text className="text-gray-600 font-medium">Privacy Policy</Text>
            </Text>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
