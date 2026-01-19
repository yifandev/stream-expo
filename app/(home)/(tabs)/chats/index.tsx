import { useRouter } from "expo-router";
import React from "react";
import { ChannelList } from "stream-chat-expo";

export default function ChatScreen() {
  const router = useRouter();

  return (
    <ChannelList
      onSelect={(channel) => router.push(`/channel/${channel.cid}`)}
    />
  );
}
