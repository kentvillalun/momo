import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { Pressable, Text, useColorScheme, View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { MainButton } from "./MainButton";

export const MedicineCard = ({ name, takenAt, onTake, onUndo }) => {
  const theme = useColorScheme();
  const pawMark = require("../../assets/objects/paw.svg");
  const time = takenAt?.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  const handleOnUndo = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onUndo?.();
  };

  return (
    <View
      className="p-6 w-full bg-card rounded-[22px] overflow-hidden relative gap-6"
      style={{ borderCurve: "continuous" }}
    >
      <View className="gap-1">
        <Text className="font-title text-[34px] leading-[41px] text-ink">
          {name}
        </Text>
        <Animated.Text
          key={takenAt ? "taken" : "not-taken"}
          entering={FadeIn.duration(250).delay(150)}
          exiting={FadeOut.duration(150)}
          className={`font-body text-[17px] leading-[22px] ${takenAt ? "text-accent" : "text-muted"}`}
        >
          {takenAt ? `Taken today, ${time}` : "Not taken yet"}
        </Animated.Text>
      </View>

      <View className="h-[60px] justify-end">
        {!takenAt ? (
          <Animated.View
            key="take"
            className="w-full"
            entering={FadeIn.duration(250).delay(150)}
            exiting={FadeOut.duration(150)}
          >
            <MainButton label="Took it" onPress={onTake} haptic="Medium" />
          </Animated.View>
        ) : (
          <Animated.View
            key="undo"
            className="self-start -mb-3"
            entering={FadeIn.duration(250).delay(150)}
            exiting={FadeOut.duration(150)}
          >
            <Pressable
              onPress={handleOnUndo}
              accessibilityRole="button"
              className="h-11 justify-center"
            >
              <Text className="font-label text-[17px] leading-[22px] text-accent">
                Undo
              </Text>
            </Pressable>
          </Animated.View>
        )}
      </View>

      {takenAt && (
        <Animated.View
          pointerEvents="none"
          className="absolute -right-3 -bottom-2"
          entering={FadeIn.duration(250).delay(150)}
          exiting={FadeOut.duration(150)}
        >
          <Image
            source={pawMark}
            style={{ width: 150, height: 150 }}
            tintColor={theme === "dark" ? "#6b4a72" : "#ddbfe2"}
          />
        </Animated.View>
      )}
    </View>
  );
};
