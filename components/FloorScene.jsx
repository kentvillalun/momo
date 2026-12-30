import { View } from "react-native";

export const FloorScene = ({ children }) => {
  return (
    <View className="bg-wall flex-[56%] overflow-hidden relative">
      <View className="absolute top-[75%] self-center aspect-square w-[370%] rounded-full bg-page" />
      {children}
    </View>
  );
};
