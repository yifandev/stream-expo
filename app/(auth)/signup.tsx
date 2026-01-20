import { FormInput } from "@/components/FormInput";
import { PasswordInput } from "@/components/PassowrdInput";
import { useSignupForm } from "@/hooks/useAuthForm";
import { supabase } from "@/lib/supabase";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Controller } from "react-hook-form";
import {
  ActivityIndicator,
  Alert,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignupScreen() {
  const [loading, setLoading] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useSignupForm();

  async function signUpWithEmail(data: {
    email: string;
    password: string;
    confirmPassword: string;
  }) {
    setLoading(true);
    const {
      data: { session },
      error,
    } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
    });

    if (error) {
      Alert.alert("Sign Up Error", error.message);
    } else if (!session) {
      Alert.alert(
        "🎉 Verification Email Sent",
        "Please check your inbox for email verification. We've sent you a magic link!",
        [
          {
            text: "Go to Login",
            onPress: () => router.push("/login"),
            style: "default",
          },
          {
            text: "Stay Here",
            style: "cancel",
          },
        ],
      );
    }
    setLoading(false);
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAwareScrollView bottomOffset={40}>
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
                      placeholder="name@example.com"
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
                      className="pl-12"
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

            {/* Confirm Password Input */}
            <View className="mb-10">
              <Text className="text-sm font-semibold text-gray-700 mb-3 tracking-wide">
                CONFIRM PASSWORD
              </Text>
              <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View className="relative">
                    <View className="absolute left-4 top-0 bottom-0 justify-center z-10">
                      <Ionicons
                        name="lock-closed"
                        size={20}
                        color={errors.confirmPassword ? "#f43f5e" : "#6b7280"}
                      />
                    </View>
                    <PasswordInput
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      placeholder="••••••••"
                      error={!!errors.confirmPassword}
                      loading={loading}
                      secureTextEntry={!confirmPasswordVisible}
                      onToggleVisibility={() =>
                        setConfirmPasswordVisible(!confirmPasswordVisible)
                      }
                      className="pl-12"
                    />
                  </View>
                )}
              />
              {errors.confirmPassword && (
                <Text className="text-rose-600 text-sm mt-2 font-medium ml-1">
                  {errors.confirmPassword.message}
                </Text>
              )}
            </View>

            {/* Sign Up Button */}
            <TouchableOpacity
              className={`
              bg-blue-600 
              rounded-xl py-4 items-center justify-center mb-6
              ${loading ? "opacity-90 bg-blue-200" : "active:opacity-95 active:scale-[0.99]"}
              shadow-lg shadow-blue-500/25
              border border-blue-700/20
            `}
              onPress={handleSubmit(signUpWithEmail)}
              disabled={loading}
              activeOpacity={0.9}
            >
              {loading ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <Text className="text-white text-lg font-semibold tracking-wide">
                  Create Account
                </Text>
              )}
            </TouchableOpacity>

            {/* Already have account */}
            <View className="flex-row justify-center pt-6 border-t border-gray-100">
              <Text className="text-gray-600">Sudah punya akun? </Text>
              <TouchableOpacity
                onPress={() => router.back()}
                disabled={loading}
              >
                <Text className="text-blue-600 font-semibold">Masuk akun</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer */}
          <View className="mt-2 px-4">
            <Text className="text-center text-gray-400 text-xs leading-5">
              Protected by reCAPTCHA. Your privacy is important to us.
            </Text>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
