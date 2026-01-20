// components/FormInput.tsx
import React from "react";
import { TextInput, View } from "react-native";

interface FormInputProps {
  value: string | undefined;
  onChangeText: (text: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  className?: string;
  error?: boolean;
  loading?: boolean;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad" | "url";
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  secureTextEntry?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
}

export function FormInput({
  value = "",
  onChangeText,
  onBlur,
  placeholder,
  className = "",
  error = false,
  loading = false,
  keyboardType = "default",
  autoCapitalize = "none",
  secureTextEntry = false,
  multiline = false,
  numberOfLines = 1,
}: FormInputProps) {
  return (
    <View className="relative">
      <TextInput
        className={`
          w-full border rounded-xl px-4 py-4 text-base font-normal
          ${
            error
              ? "border-rose-500 bg-rose-50 text-rose-900"
              : "border-gray-300 bg-white text-gray-900"
          }
          ${loading ? "opacity-60" : ""}
          ${multiline ? "min-h-[100px] text-top" : ""}
          ${className}
        `}
        onBlur={onBlur}
        onChangeText={onChangeText}
        value={value}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        autoCapitalize={autoCapitalize}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        editable={!loading}
        selectionColor={error ? "#f43f5e" : "#6366f1"}
        multiline={multiline}
        numberOfLines={numberOfLines}
        textAlignVertical={multiline ? "top" : "center"}
      />
    </View>
  );
}
