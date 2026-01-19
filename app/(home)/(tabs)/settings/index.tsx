import { supabase } from "@/lib/supabase";
import { useAuth } from "@/providers/AuthProvider";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

export default function Account() {
  const { session } = useAuth();
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState("");
  const [website, setWebsite] = useState("");
  const [fullName, setFullName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");

  useEffect(() => {
    if (session) getProfile();
  }, [session]);

  async function getProfile() {
    try {
      setLoading(true);
      if (!session?.user) throw new Error("No user on the session!");

      const { data, error, status } = await supabase
        .from("profiles")
        .select(`username, website, avatar_url,full_name`)
        .eq("id", session?.user.id)
        .single();
      if (error && status !== 406) {
        throw error;
      }

      if (data) {
        setUsername(data.username);
        setWebsite(data.website);
        setAvatarUrl(data.avatar_url);
        setFullName(data.full_name);
      }
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert("Error", error.message);
      }
    } finally {
      setLoading(false);
    }
  }

  async function updateProfile({
    username,
    website,
    avatar_url,
    full_name,
  }: {
    username: string;
    website: string;
    avatar_url: string;
    full_name: string;
  }) {
    try {
      setLoading(true);
      if (!session?.user) throw new Error("No user on the session!");

      const updates = {
        id: session?.user.id,
        username,
        website,
        avatar_url,
        full_name,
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

  if (loading && !username) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50">
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text className="mt-4 text-gray-600">Loading profile...</Text>
      </View>
    );
  }

  return (
    <KeyboardAwareScrollView
      showsVerticalScrollIndicator={false}
      bottomOffset={20}
      className="flex-1 p-4"
    >
      <View className="mb-4">
        {/* Profile Info Card */}
        <View className="mb-6 items-center">
          <View className="h-24 w-24 items-center justify-center rounded-full bg-blue-400">
            <Text className="text-3xl font-bold text-white">
              {username?.[0]?.toUpperCase() ||
                session?.user?.email?.[0]?.toUpperCase() ||
                "U"}
            </Text>
          </View>
          <Text className="mt-4 text-xl font-semibold text-gray-900">
            {username || "No username set"}
          </Text>
          <Text className="text-gray-500 ">{session?.user?.email}</Text>
        </View>

        {/* Email Field */}
        <View className="mb-4">
          <Text className="mb-2 text-sm font-medium text-gray-700">Email</Text>
          <View className="flex-row items-center rounded-xl border border-gray-200 bg-gray-50 px-4">
            {/* Icon email dari Ionicons */}
            <Ionicons name="mail" size={20} color="#3b82f6" className="mr-3" />

            <Text className="flex-1 py-4 text-gray-600">
              {session?.user?.email}
            </Text>
          </View>
        </View>

        {/* Username Field */}
        <View className="mb-4">
          <Text className="mb-2 text-sm font-medium text-gray-700">
            Username
          </Text>
          <View className="flex-row items-center rounded-xl border border-gray-200 bg-white px-4">
            <Ionicons
              name="person"
              size={20}
              color="#3b82f6"
              className="mr-3"
            />
            <TextInput
              className="flex-1 py-4 text-gray-900"
              placeholder="Enter your username"
              value={username}
              onChangeText={setUsername}
              placeholderTextColor="#9ca3af"
            />
          </View>
        </View>

        {/* Full_Name field */}
        <View className="mb-4">
          <Text className="mb-2 text-sm font-medium text-gray-700">
            Full Name
          </Text>
          <View className="flex-row items-center rounded-xl border border-gray-200 bg-white px-4">
            <Ionicons
              name="person"
              size={20}
              color="#3b82f6"
              className="mr-3"
            />
            <TextInput
              className="flex-1 py-4 text-gray-900"
              placeholder="Enter your Fullname"
              value={fullName}
              onChangeText={setFullName}
              placeholderTextColor="#9ca3af"
            />
          </View>
        </View>

        {/* Website Field */}
        <View className="mb-6">
          <Text className="mb-2 text-sm font-medium text-gray-700">
            Website
          </Text>
          <View className="flex-row items-center rounded-xl border border-gray-200 bg-white px-4">
            {/* Icon globe dari Ionicons */}
            <Ionicons
              name="globe"
              size={20}
              color={"#3b82f6"}
              className="mr-3"
            />

            <TextInput
              className="flex-1 py-4 text-gray-900"
              placeholder="https://example.com"
              value={website}
              onChangeText={setWebsite}
              placeholderTextColor="#9ca3af"
              keyboardType="url"
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Update Button */}
        <TouchableOpacity
          className={`rounded-xl py-4 ${loading ? "bg-blue-200" : "bg-blue-400"}`}
          onPress={() =>
            updateProfile({
              username,
              website,
              avatar_url: avatarUrl,
              full_name: fullName,
            })
          }
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-center text-base font-semibold text-white">
              Update Profile
            </Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Sign Out Button */}
      <TouchableOpacity
        className="rounded-xl border border-red-200 bg-red-50 py-4"
        onPress={() => supabase.auth.signOut()}
      >
        <Text className="text-center text-base font-semibold text-red-600">
          Sign Out
        </Text>
      </TouchableOpacity>

      {/* Footer Info */}
      <View className="mt-4 items-center mb-10">
        <Text className="text-sm text-gray-400">
          User ID: {session?.user?.id?.substring(0, 8)}...
        </Text>
        <Text className="mt-1 text-xs text-gray-400">
          Last updated: {new Date().toLocaleDateString()}
        </Text>
      </View>
    </KeyboardAwareScrollView>
  );
}
