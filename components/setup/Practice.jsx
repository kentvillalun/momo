import { Image } from "expo-image";
import { Text, useColorScheme, View } from "react-native";
import Animated, {
  FadeIn,
  FadeInLeft,
  FadeInRight,
  FadeOut,
  FadeOutLeft,
  FadeOutRight,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useOnboarding } from "../../context/OnboardingContext";
import { MomoAnimation } from "../MomoAnimation";
import { BottomFade } from "../ui/BottomFade";
import { MedicineCard } from "../ui/MedicineCard";

export const Practice = ({ goingBack, takenAt, setTakenAt }) => {
  const { name } = useOnboarding();
  const theme = useColorScheme();

  const idle = require("../../assets/momo/animated/idle.json");
  const celebrating =
    theme === "dark"
      ? require("../../assets/momo/still/celebrating-dark.svg")
      : require("../../assets/momo/still/celebrating.svg");

  const height = useSharedValue(1);
  const celebratingOpacity = useSharedValue(takenAt ? 1 : 0);

  const momoStyle = useAnimatedStyle(() => ({
    transform: [{ scaleY: height.value }],
  }));
  const idleStyle = useAnimatedStyle(() => ({
    opacity: 1 - celebratingOpacity.value,
  }));
  const celebratingStyle = useAnimatedStyle(() => ({
    opacity: celebratingOpacity.value,
  }));

 
  const changeMomo = (isCelebrating) => {
    height.value = withSequence(
      withTiming(0.94, { duration: 120 }),
      withSpring(1, { mass: 1, damping: 12, stiffness: 220 }),
    );
    celebratingOpacity.value = withDelay(
      120,
      withTiming(isCelebrating ? 1 : 0, { duration: 0 }),
    );
  };

  const handleTake = () => {
    setTakenAt(new Date());
    changeMomo(true);
  };

  const handleUndo = () => {
    setTakenAt(null);
    changeMomo(false);
  };

  return (
    <Animated.View
      className="flex-1 gap-8"
      exiting={(goingBack ? FadeOutRight : FadeOutLeft).duration(150)}
      entering={(goingBack ? FadeInLeft : FadeInRight).duration(250).delay(150)}
    >
      <Animated.View
        key={takenAt ? "taken" : "not-taken"}
        className="px-6 gap-2"
        entering={FadeIn.duration(250).delay(150)}
        exiting={FadeOut.duration(150)}
      >
        <Text className="font-title text-[34px] leading-[41px] text-ink">
          {takenAt ? "That’s all it takes." : "Your card is ready."}
        </Text>
        <Text className="font-body text-[17px] leading-[22px] text-muted">
          {takenAt
            ? "That was practice, so it isn’t saved."
            : "Tap Took it to try. This one’s just practice."}
        </Text>
      </Animated.View>

      <View className="flex-1 px-6">
        <View className="flex-1 justify-end items-center -mb-9">
          <Animated.View
            className="h-[310px] shrink aspect-square"
            style={[{ transformOrigin: "bottom" }, momoStyle]}
          >
            <Animated.View style={idleStyle}>
              <MomoAnimation source={idle} loop autoPlay />
            </Animated.View>
            <Animated.View className="absolute inset-0" style={celebratingStyle}>
              <Image
                source={celebrating}
                style={{ width: "100%", height: "100%" }}
                contentFit="contain"
              />
            </Animated.View>
          </Animated.View>
          <BottomFade className="h-[121px]" />
        </View>
        <MedicineCard
          name={name}
          takenAt={takenAt}
          onTake={handleTake}
          onUndo={handleUndo}
        />
      </View>
    </Animated.View>
  );
};
