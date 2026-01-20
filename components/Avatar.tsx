import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useEffect, useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import { supabase } from "../lib/supabase";

interface Props {
  size: number;
  url: string | null;
  onUpload: (filePath: string) => void;
}

export default function Avatar({ url, size = 150, onUpload }: Props) {
  const [uploading, setUploading] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const avatarSize = { height: size, width: size };

  useEffect(() => {
    if (url) downloadImage(url);
  }, [url]);

  async function downloadImage(path: string) {
    try {
      const { data, error } = await supabase.storage
        .from("avatars")
        .download(path);

      if (error) {
        throw error;
      }

      const fr = new FileReader();
      fr.readAsDataURL(data);
      fr.onload = () => {
        setAvatarUrl(fr.result as string);
      };
    } catch (error) {
      if (error instanceof Error) {
        console.log("Error downloading image: ", error.message);
        // Set default avatar if download fails
        setAvatarUrl(null);
      }
    }
  }

  async function uploadAvatar() {
    try {
      setUploading(true);

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"], // Restrict to only images
        allowsMultipleSelection: false, // Can only select one image
        allowsEditing: true, // Allows the user to crop / rotate their photo before uploading it
        quality: 1,
        exif: false, // We don't want nor need that data.
        aspect: [1, 1], // Force square aspect ratio for avatars
      });

      if (result.canceled || !result.assets || result.assets.length === 0) {
        console.log("User cancelled image picker.");
        return;
      }

      const image = result.assets[0];
      console.log("Got image", image);

      if (!image.uri) {
        throw new Error("No image uri!");
      }

      const arraybuffer = await fetch(image.uri).then((res) =>
        res.arrayBuffer(),
      );

      const fileExt = image.uri?.split(".").pop()?.toLowerCase() ?? "jpeg";
      const path = `${Date.now()}.${fileExt}`;
      const { data, error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(path, arraybuffer, {
          contentType: image.mimeType ?? "image/jpeg",
        });

      if (uploadError) {
        throw uploadError;
      }

      onUpload(data.path);
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert("Upload Error", error.message);
      } else {
        throw error;
      }
    } finally {
      setUploading(false);
    }
  }

  return (
    <View className="items-center">
      <View className="relative ">
        {/* Avatar Image or Placeholder */}
        {avatarUrl ? (
          <Image
            source={{ uri: avatarUrl }}
            style={[avatarSize, { borderRadius: size / 2 }]} // Tambahkan border radius di sini
            className="border-4 border-white shadow-lg"
            contentFit="cover"
            transition={200}
          />
        ) : (
          <View
            style={[avatarSize]}
            className="rounded-full bg-blue-500 border-4 border-white shadow-lg items-center justify-center"
          >
            <Ionicons name="person" size={size * 0.4} color="white" />
          </View>
        )}

        {/* Upload Button Overlay */}
        <TouchableOpacity
          onPress={uploadAvatar}
          disabled={uploading}
          className="absolute bottom-0 right-0 bg-indigo-500 rounded-full p-3 shadow-lg border-2 border-white"
          activeOpacity={0.8}
        >
          {uploading ? (
            <View className="h-6 w-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <Ionicons name="camera" size={20} color="white" />
          )}
        </TouchableOpacity>
      </View>

      {/* Upload Status Text */}
      <View className="mt-4">
        <TouchableOpacity
          onPress={uploadAvatar}
          disabled={uploading}
          className="bg-gray-100 px-4 py-2 rounded-lg active:bg-gray-200"
        >
          <View className="flex-row items-center justify-center space-x-2 gap-x-1">
            {uploading ? (
              <>
                <View className="h-4 w-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                <Text className="text-indigo-600 font-medium">
                  Uploading...
                </Text>
              </>
            ) : (
              <>
                <Ionicons name="cloud-upload" size={16} color="#4F46E5" />
                <Text className="text-indigo-600 font-medium">
                  Change Photo
                </Text>
              </>
            )}
          </View>
        </TouchableOpacity>
      </View>

      {/* Helper Text */}
      <Text className="text-gray-500 text-xs mt-2 text-center">
        Recommended: Square image, max 2MB
      </Text>
    </View>
  );
}
