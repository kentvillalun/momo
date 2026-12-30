import { Text, View } from "react-native";

export const SpeechBubble = ({ children }) => {
  return (
    <View
      className="self-start bg-bubble rounded-[24px] px-5 py-[14px]"
      style={{ borderCurve: "continuous" }}
    >
      <View className="absolute -bottom-[10px] left-[84px] w-[22px] h-[22px] rounded-[4px] rotate-45 bg-bubble" />
      <Text className="font-title text-[22px] leading-[28px] text-on-bubble">
        {children}
      </Text>
    </View>
  );
};
