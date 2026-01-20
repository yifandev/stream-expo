// lib/storage.ts
import { SupabaseClient } from "@supabase/supabase-js";

interface UploadResult {
  path: string;
  url: string;
  error?: Error;
}

export async function uploadAvatar(
  supabase: SupabaseClient,
  base64Data: string,
  userId: string,
  oldAvatarPath?: string,
): Promise<UploadResult> {
  try {
    // Hapus avatar lama jika ada
    if (oldAvatarPath) {
      try {
        await supabase.storage.from("avatars").remove([oldAvatarPath]);
      } catch (error) {
        console.warn("Failed to delete old avatar:", error);
      }
    }

    // Generate file name dan path
    const timestamp = Date.now();
    const fileName = `${userId}-${timestamp}.jpeg`;
    const filePath = `${fileName}`;

    // Convert base64 ke Uint8Array (lebih efisien)
    const binaryString = atob(base64Data);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    // Upload file
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(filePath, bytes, {
        contentType: "image/jpeg",
        upsert: true,
      });

    if (uploadError) {
      throw uploadError;
    }

    // Dapatkan URL publik
    const { data: urlData } = supabase.storage
      .from("avatars")
      .getPublicUrl(filePath);

    return {
      path: uploadData.path,
      url: urlData.publicUrl,
    };
  } catch (error) {
    console.error("Upload error:", error);
    return {
      path: "",
      url: "",
      error: error as Error,
    };
  }
}

export function extractFileNameFromUrl(url: string): string | null {
  try {
    const urlObj = new URL(url);
    return urlObj.pathname.split("/").pop() || null;
  } catch {
    // Jika parsing URL gagal, coba ekstrak manual
    const match = url.match(/avatars\/([^?]+)/);
    return match ? match[1] : null;
  }
}
