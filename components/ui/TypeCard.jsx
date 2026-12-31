import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { Pressable, Text, useColorScheme, View } from "react-native";

export const TypeCard = ({ jar = "vitamins", onPress, selected = false }) => {
  const theme = useColorScheme();
  const handleOnPress = () => {
    Haptics.selectionAsync();
    onPress?.();
  };

  const vitamins =
    theme === "dark"
      ? require("../../assets/objects/vitamins-jar-dark.svg")
      : require("../../assets/objects/vitamins-jar.svg");

  const medicine =
    theme === "dark"
      ? require("../../assets/objects/medicine-jar-dark.svg")
      : require("../../assets/objects/medicine-jar.svg");

  const vitaminDetails = {
    title: "Vitamins",
    source: vitamins,
    description: "and other\n suplements",
  };

  const medicineDetails = {
    title: "Medicine",
    source: medicine,
    description: "prescribed or\n from the pharmacy",
  };
  return (
    <Pressable
      onPress={handleOnPress}
      className={`flex-1 flex-col w-full items-center justify-center rounded-[22px] gap-5 py-9 transition-all duration-press transform ease-out scale-100 active:scale-[0.97] ${selected ? "bg-picked" : "bg-card"}`}
      style={{ borderCurve: "continuous" }}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityHint="Opens the next question"
    >
      <View>
        <Image
          source={
            jar === "vitamins" ? vitaminDetails.source : medicineDetails.source
          }
          style={{ width: 125, height: 146 }}
        />
      </View>
      <View className="gap-0.5 items-center">
        <Text
          className={`font-label text-[17px] leading-[22px] text-center transition-colors ease-out duration-press ${selected ? "text-accent" : "text-ink"}`}
        >
          {jar === "vitamins" ? vitaminDetails.title : medicineDetails.title}
        </Text>
        <Text
          className={`font-body text-[15px] leading-[20px] text-center transition-colors ease-out duration-press ${selected ? "text-accent" : "text-muted"}`}
        >
          {jar === "vitamins"
            ? vitaminDetails.description
            : medicineDetails.description}
        </Text>
      </View>
    </Pressable>
  );
};
