import { AntDesign, Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Pressable,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

const onboardingData = [
  {
    id: "1",
    title: "Selamat Datang 👋",
    description: "Aplikasi chat cepat, aman, dan realtime",
    icon: (props: any) => <Feather name="zap" {...props} />,
    color: "#3B82F6", // blue-500
  },
  {
    id: "2",
    title: "Chat Realtime 💬",
    description: "Ngobrol langsung tanpa delay dengan siapa saja",
    icon: (props: any) => <Feather name="message-circle" {...props} />,
    color: "#8B5CF6", // violet-500
  },
  {
    id: "3",
    title: "Aman & Private 🔐",
    description: "Pesan kamu terenkripsi dan privasi terjaga",
    icon: (props: any) => <Feather name="shield" {...props} />,
    color: "#10B981", // emerald-500
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef<FlatList>(null);

  const isLast = currentIndex === onboardingData.length - 1;

  const handleNext = () => {
    if (isLast) {
      router.replace("/login");
    } else {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    }
  };

  const handleSkip = () => {
    router.replace("/login");
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex - 1,
        animated: true,
      });
    }
  };

  const renderItem = ({ item }: { item: (typeof onboardingData)[0] }) => {
    const Icon = item.icon;

    return (
      <View
        className="flex-1 items-center justify-center px-8"
        style={{ width }}
      >
        <View className="items-center justify-center mb-10">
          <View
            className="w-32 h-32 rounded-3xl items-center justify-center mb-8"
            style={{
              backgroundColor: `${item.color}15`,
              shadowColor: item.color,
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.1,
              shadowRadius: 16,
              elevation: 8,
            }}
          >
            <Icon size={64} color={item.color} />
          </View>
        </View>

        <View className="items-center">
          <Text className="text-3xl font-bold text-gray-900 text-center mb-4">
            {item.title}
          </Text>
          <Text className="text-lg text-gray-600 text-center leading-relaxed px-4">
            {item.description}
          </Text>
        </View>
      </View>
    );
  };

  const renderPagination = () => {
    return (
      <View className="flex-row justify-center items-center mt-8 mb-4">
        {onboardingData.map((_, index) => {
          const inputRange = [
            (index - 1) * width,
            index * width,
            (index + 1) * width,
          ];

          const dotWidth = scrollX.interpolate({
            inputRange,
            outputRange: [8, 24, 8],
            extrapolate: "clamp",
          });

          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.3, 1, 0.3],
            extrapolate: "clamp",
          });

          return (
            <Animated.View
              key={index}
              className="h-2 rounded-full bg-blue-500 mx-1"
              style={{
                width: dotWidth,
                opacity,
              }}
            />
          );
        })}
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1">
        {/* Header */}
        <View className="flex-row justify-between items-center px-6 pt-4">
          {currentIndex > 0 ? (
            <Pressable
              onPress={handleBack}
              className="flex-row items-center"
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <AntDesign name="left" size={20} color="#6B7280" />
              <Text className="text-gray-500 font-medium ml-1">Kembali</Text>
            </Pressable>
          ) : (
            <View className="w-20" />
          )}

          <Pressable
            onPress={handleSkip}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text className="text-gray-500 font-medium">Skip</Text>
          </Pressable>
        </View>

        {/* Carousel */}
        <FlatList
          ref={flatListRef}
          data={onboardingData}
          renderItem={renderItem}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: false },
          )}
          onMomentumScrollEnd={(event) => {
            const index = Math.round(event.nativeEvent.contentOffset.x / width);
            setCurrentIndex(index);
          }}
          scrollEventThrottle={16}
          bounces={false}
        />

        {/* Pagination Dots */}
        {renderPagination()}

        {/* Next Button */}
        <View className="px-6 pb-8 pt-4">
          <Pressable
            onPress={handleNext}
            className={`
              flex-row items-center justify-center 
              py-4 rounded-2xl 
              ${isLast ? "bg-blue-500" : "bg-gray-900"}
              active:opacity-90
              shadow-lg
            `}
            style={{
              shadowColor: isLast ? "#3B82F6" : "#111827",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 6,
            }}
          >
            <Text className="text-white font-semibold text-lg">
              {isLast ? "Mulai Sekarang" : "Lanjut"}
            </Text>
            {!isLast && (
              <Feather
                name="chevron-right"
                size={20}
                color="white"
                className="ml-2"
              />
            )}
          </Pressable>

          {/* Step indicator text */}
          <View className="mt-4">
            <Text className="text-gray-400 text-center text-sm">
              Langkah {currentIndex + 1} dari {onboardingData.length}
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
