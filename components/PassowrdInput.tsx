import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { TextInput, TouchableOpacity, View } from "react-native";

interface PasswordInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  error?: boolean;
  className?: string;
  loading?: boolean;
  secureTextEntry?: boolean;
  onToggleVisibility?: () => void;
  showVisibilityToggle?: boolean;
}

export function PasswordInput({
  value,
  onChangeText,
  onBlur,
  className = "",
  placeholder = "••••••••",
  error = false,
  loading = false,
  secureTextEntry = true,
  onToggleVisibility,
  showVisibilityToggle = true,
}: PasswordInputProps) {
  return (
    <View className="relative">
      <TextInput
        className={`
          w-full border rounded-xl px-4 py-4 text-base font-normal
          ${showVisibilityToggle ? "pr-12" : "pr-4"}
          ${
            error
              ? "border-rose-500 bg-rose-50 text-rose-900"
              : "border-gray-300 bg-white text-gray-900"
          }
          ${loading ? "opacity-60" : ""}
          ${className}
          
        `}
        onBlur={onBlur}
        onChangeText={onChangeText}
        value={value}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        autoCapitalize="none"
        secureTextEntry={secureTextEntry}
        editable={!loading}
        selectionColor={error ? "#f43f5e" : "#6366f1"}
      />

      {showVisibilityToggle && onToggleVisibility && (
        <TouchableOpacity
          className={`absolute right-4 top-0 bottom-0 justify-center ${
            loading ? "opacity-50" : ""
          }`}
          onPress={onToggleVisibility}
          disabled={loading}
          activeOpacity={0.7}
        >
          <Ionicons
            name={secureTextEntry ? "eye-outline" : "eye-off-outline"}
            size={22}
            color={error ? "#f43f5e" : "#6b7280"}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}
