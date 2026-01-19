import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Channel as ChannelType } from "stream-chat";
import {
  Channel,
  MessageInput,
  MessageList,
  useChatContext,
} from "stream-chat-expo";

export default function ChannelScreen() {
  const [channel, setChannel] = useState<ChannelType | null>(null);
  const { cid } = useLocalSearchParams<{ cid: string }>();
  const { client } = useChatContext();

  useEffect(() => {
    let mounted = true;

    const fetchChannel = async () => {
      const channels = await client.queryChannels({ cid });
      if (mounted) setChannel(channels[0]);
    };

    fetchChannel();
    return () => {
      mounted = false;
    };
  }, [cid, client]);

  if (!channel) {
    return <ActivityIndicator style={{ flex: 1 }} />;
  }

  return (
    <Channel channel={channel} keyboardVerticalOffset={40}>
      <MessageList />
      <SafeAreaView edges={["bottom"]} style={{ backgroundColor: "white" }}>
        <MessageInput />
      </SafeAreaView>
    </Channel>
  );
}
