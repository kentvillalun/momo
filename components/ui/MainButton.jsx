import * as Haptics from "expo-haptics";
import { Pressable } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

export const MainButton = ({ label, onPress, disabled = false }) => {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="button"
      className={`py-[19px] rounded-[20px] scale-100 active:scale-[0.97] transition-all duration-[120ms] ease-out ${
        disabled ? "bg-plum-pale" : "bg-plum"
      }`}
      style={{ borderCurve: "continuous" }}
    >
      <Animated.Text
        key={label}
        className={`font-label text-[17px] leading-[22px] text-center ${
          disabled ? "text-muted" : "text-on-plum"
        }`}
        entering={FadeIn.duration(200)}
      >
        {label}
      </Animated.Text>
    </Pressable>
  );
};
