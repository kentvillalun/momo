import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { Pressable, Text, useColorScheme, View } from "react-native";

export const ScheduleCard = ({
  onPress,
  selected = false,
  schedule = "setTime",
}) => {
  const theme = useColorScheme();

  const clock =
    theme === "dark"
      ? require("../../assets/objects/clock-dark.svg")
      : require("../../assets/objects/clock.svg");

  const glassWater =
    theme === "dark"
      ? require("../../assets/objects/glass-dark.svg")
      : require("../../assets/objects/glass.svg");

  const setTimeDetails = {
    title: "At set times",
    description: "like every morning",
    source: clock,
  };

  const noScheduleDetails = {
    title: "Only when I need it",
    description: "no schedule",
    source: glassWater,
  };

  const handlePress = () => {
    Haptics.selectionAsync();
    onPress?.();
  };

  return (
    <Pressable
      className={`flex-row items-center rounded-[22px] justify-between transition-colors duration-press ease-out p-6 ${selected ? "bg-picked" : "bg-card"}`}
      style={{ borderCurve: "continuous" }}
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
    >
      <View className="gap-1">
        <Text
          className={`font-label text-[17px] leading-[22px] transition-colors duration-press ease-out ${selected ? "text-accent" : "text-ink"}`}
        >
          {schedule === "setTime"
            ? setTimeDetails.title
            : noScheduleDetails.title}
        </Text>
        <Text
          className={`font-body text-[15px] leading-[20px] transition-colors duration-press ease-out ${selected ? "text-accent" : "text-muted"}`}
        >
          {schedule === "setTime"
            ? setTimeDetails.description
            : noScheduleDetails.description}
        </Text>
      </View>

      <View>
        <Image
          source={
            schedule === "setTime"
              ? setTimeDetails.source
              : noScheduleDetails.source
          }
          style={{ width: 107, height: 124 }}
        />
      </View>
    </Pressable>
  );
};
