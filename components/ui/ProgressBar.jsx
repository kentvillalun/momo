import { View } from "react-native";
import Animated from "react-native-reanimated";

export const ProgressBar = ({ progress }) => {
  return (
    <View
      className="h-2.5 rounded-full bg-line overflow-hidden"
      accessibilityRole="progressbar"
      accessibilityLabel="Setup progress"
      accessibilityValue={{ min: 0, max: 100, now: progress }}
    >
      <Animated.View
        className="h-full rounded-full bg-accent"
        style={{
          width: `${progress}%`,
          transitionProperty: "width",
          transitionDuration: 400,
          transitionTimingFunction: "ease-out",
        }}
      />
    </View>
  );
};
