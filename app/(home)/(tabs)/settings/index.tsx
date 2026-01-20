import Avatar from "@/components/Avatar";
import { FormInput } from "@/components/FormInput";
import { useProfileForm } from "@/hooks/useAuthForm";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/providers/AuthProvider";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Controller } from "react-hook-form";
import {
  ActivityIndicator,
  Alert,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

export default function Profile() {
  const { session } = useAuth();
  const [loading, setLoading] = useState(true);
  const [avatarUrl, setAvatarUrl] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useProfileForm();

  useEffect(() => {
    if (session) getProfile();
  }, [session]);

  async function getProfile() {
    try {
      setLoading(true);
      if (!session?.user) throw new Error("No user on the session!");

      const { data, error, status } = await supabase
        .from("profiles")
        .select(`full_name, username, website, avatar_url`)
        .eq("id", session?.user.id)
        .single();
      if (error && status !== 406) {
        throw error;
      }

      if (data) {
        reset({
          full_name: data.full_name || "",
          username: data.username || "",
          website: data.website || "",
        });
        setAvatarUrl(data.avatar_url || "");
      }
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert("Error", error.message);
      }
    } finally {
      setLoading(false);
    }
  }

  async function updateProfile(data: {
    full_name?: string;
    username?: string;
    website?: string;
    avatar_url?: string;
  }) {
    try {
      setLoading(true);
      if (!session?.user) throw new Error("No user on the session!");

      const updates = {
        id: session?.user.id,
        full_name: data.full_name || "",
        username: data.username || "",
        website: data.website || "",
        avatar_url: data.avatar_url || "",
        updated_at: new Date(),
      };

      const { error } = await supabase.from("profiles").upsert(updates);

      if (error) {
        throw error;
      }

      Alert.alert("Success", "Profile updated successfully!");
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert("Error", error.message);
      }
    } finally {
      setLoading(false);
    }
  }

  const onSubmit = (data: any) => {
    updateProfile({
      ...data,
      avatar_url: avatarUrl || data.avatar_url,
    });
  };

  return (
    <KeyboardAwareScrollView
      bottomOffset={20}
      showsVerticalScrollIndicator={false}
      className="flex-1"
    >
      <View className="container mx-auto px-4 py-8 max-w-md">
        {/* Avatar Section */}
        <View className="items-center mb-8">
          <Avatar
            size={120}
            url={avatarUrl}
            onUpload={(url: string) => {
              setAvatarUrl(url);
              updateProfile({ avatar_url: url });
            }}
          />
        </View>

        {/* Email Display */}
        <View className="mb-6">
          <Text className="text-sm font-medium text-gray-700 mb-2">
            Email Address
          </Text>
          <View className="bg-gray-100 border border-gray-300 rounded-xl px-4 py-3">
            <Text className="text-gray-900">{session?.user?.email}</Text>
          </View>
          <Text className="text-xs text-gray-500 mt-1">
            Email cannot be changed
          </Text>
        </View>

        {/* Profile Form */}
        <View className="gap-2 space-y-5">
          <Controller
            control={control}
            name="full_name"
            render={({ field: { onChange, onBlur, value } }) => (
              <View>
                <Text className="text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </Text>
                <FormInput
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholder="Enter your full name"
                  error={!!errors.full_name}
                  loading={loading}
                  autoCapitalize="words"
                />
                {errors.full_name && (
                  <Text className="text-rose-500 text-xs mt-1">
                    {errors.full_name.message}
                  </Text>
                )}
              </View>
            )}
          />

          <Controller
            control={control}
            name="username"
            render={({ field: { onChange, onBlur, value } }) => (
              <View>
                <Text className="text-sm font-medium text-gray-700 mb-2">
                  Username
                </Text>
                <FormInput
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholder="Enter username"
                  error={!!errors.username}
                  loading={loading}
                />
                {errors.username && (
                  <Text className="text-rose-500 text-xs mt-1">
                    {errors.username.message}
                  </Text>
                )}
                <Text className="text-xs text-gray-500 mt-1">
                  Only letters, numbers, and underscores allowed
                </Text>
              </View>
            )}
          />

          <Controller
            control={control}
            name="website"
            render={({ field: { onChange, onBlur, value } }) => (
              <View>
                <Text className="text-sm font-medium text-gray-700 mb-2">
                  Website
                </Text>
                <FormInput
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholder="https://example.com"
                  error={!!errors.website}
                  loading={loading}
                  keyboardType="url"
                />
                {errors.website && (
                  <Text className="text-rose-500 text-xs mt-1">
                    {errors.website.message}
                  </Text>
                )}
              </View>
            )}
          />
        </View>

        {/* Action Buttons */}
        <View className="mt-8 space-y-4 gap-y-2">
          <TouchableOpacity
            onPress={handleSubmit(onSubmit)}
            disabled={loading}
            activeOpacity={0.8}
            className={`
      bg-indigo-600 rounded-xl py-4 px-6
      flex-row items-center justify-center
      shadow-sm shadow-indigo-200
      ${loading ? "opacity-70" : "active:bg-indigo-700"}
      ${errors && Object.keys(errors).length > 0 ? "opacity-70" : ""}
    `}
          >
            {loading ? (
              <View className="flex-row items-center space-x-3">
                <ActivityIndicator size="small" color="white" />
                <Text className="text-white font-semibold text-lg">
                  Updating Profile...
                </Text>
              </View>
            ) : (
              <View className="flex-row items-center space-x-2 gap-x-2">
                <Ionicons name="checkmark-circle" size={20} color="white" />
                <Text className="text-white font-semibold text-lg">
                  Update Profile
                </Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Sign Out Button */}
          <View className="">
            <TouchableOpacity
              onPress={() => supabase.auth.signOut()}
              activeOpacity={0.8}
              className="
        bg-white border border-gray-200 rounded-xl py-4 px-6
        flex-row items-center justify-center
        shadow-sm active:bg-gray-50
      "
            >
              <View className="flex-row items-center space-x-2 gap-x-2">
                <Ionicons name="log-out-outline" size={20} color="#EF4444" />
                <Text className="text-rose-600 font-semibold text-lg">
                  Sign Out
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          <Text className="text-center text-xs text-gray-500 mt-6">
            Last updated: {new Date().toLocaleDateString()}
          </Text>
        </View>
      </View>
    </KeyboardAwareScrollView>
  );
}
