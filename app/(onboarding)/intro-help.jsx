import { router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import Animated, {
  FadeIn,
  FadeInDown,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MomoAnimation } from "../../components/MomoAnimation";
import { OnboardingTopBar } from "../../components/navigation/OnboardingTopBar";
import { BottomFade } from "../../components/ui/BottomFade";
import { MainButton } from "../../components/ui/MainButton";
import { SpeechBubble } from "../../components/ui/SpeechBubble";
import { useOnboarding } from "../../context/OnboardingContext";

export default function IntroHelp() {
  const insets = useSafeAreaInsets();
  const { nickname } = useOnboarding();
  const bottomSpace = Math.max(insets.bottom, 16);
  const [step, setStep] = useState("remember");

  const idle = require("../../assets/momo/animated/idle.json");
  const proud = require("../../assets/momo/animated/proud.json");

  const height = useSharedValue(1);
  const proudOpacity = useSharedValue(0);
  const leaving = useSharedValue(0);

  const momoStyle = useAnimatedStyle(() => ({
    opacity: 1 - leaving.value,
    transform: [{ translateY: leaving.value * 80 }, { scaleY: height.value }],
  }));
  const wordsStyle = useAnimatedStyle(() => ({ opacity: 1 - leaving.value }));
  const idleStyle = useAnimatedStyle(() => ({
    opacity: 1 - proudOpacity.value,
  }));
  const proudStyle = useAnimatedStyle(() => ({ opacity: proudOpacity.value }));

  const goTo = (nextStep) => {
    const isRemind = nextStep === "remind";
    const delay = isRemind ? 800 : 0;

    setStep(nextStep);
    height.value = withDelay(
      delay,
      withSequence(
        withTiming(0.94, { duration: 120 }),
        withSpring(1, { mass: 1, damping: 12, stiffness: 220 }),
      ),
    );
    
    proudOpacity.value = withDelay(
      delay + 120,
      withTiming(isRemind ? 1 : 0, { duration: 0 }),
    );
  };

  const openSetup = () => {
    if (leaving.value > 0) return;

    // Setup covers this page, so put everything back for when they return.
    leaving.value = withSequence(
      withTiming(1, { duration: 250 }),
      withDelay(600, withTiming(0, { duration: 0 })),
    );
    setTimeout(() => router.push("/setup"), 250);
  };

  return (
    <View className="flex-1 bg-page" style={{ paddingTop: insets.top + 80 }}>
      <OnboardingTopBar
        onBack={step === "remind" ? () => goTo("remember") : undefined}
      />

      {step === "remember" && (
        <Animated.View
          className="gap-4 px-6"
          exiting={FadeOut.duration(200)}
        >
          <View className="gap-2">
            <Animated.Text
              className="font-title text-ink text-[46px] leading-[50px]"
              entering={FadeInDown.duration(300).delay(450)}
            >
              I’ll remember{"\n"}for you.
            </Animated.Text>
            <Animated.Text
              className="font-body text-muted text-[17px] leading-[22px]"
              entering={FadeInDown.duration(300).delay(750)}
            >
              Tell me when you take your medicine. I’ll keep track, so you don’t
              have to wonder.
            </Animated.Text>
          </View>
          <Animated.View entering={FadeInDown.duration(300).delay(1300)}>
            <SpeechBubble>Yes! Today{"\n"}at 8:02 AM.</SpeechBubble>
          </Animated.View>
        </Animated.View>
      )}
      {step === "remind" && (
        <Animated.View
          className="gap-4 px-6"
          style={wordsStyle}
          exiting={FadeOut.duration(200)}
        >
          <View className="gap-2">
            <Animated.Text
              className="font-title text-ink text-[46px] leading-[50px]"
              entering={FadeInDown.duration(300).delay(400)}
            >
              And I can{"\n"}remind you.
            </Animated.Text>
            <Animated.Text
              className="font-body text-muted text-[17px] leading-[22px]"
              entering={FadeInDown.duration(300).delay(700)}
            >
              Pick a time, and I’ll let you know.{"\n"}Only if you want me to.
            </Animated.Text>
          </View>
          <Animated.View entering={FadeInDown.duration(300).delay(1100)}>
            <SpeechBubble>
              {nickname}, it’s time for{"\n"}your Vitamin C.
            </SpeechBubble>
          </Animated.View>
        </Animated.View>
      )}

      <View className="flex-1 ">
        <Animated.View
          className="absolute -top-[7%] left-[3%] h-[107%] aspect-square"
          entering={FadeIn.duration(300).delay(300)}
        >
          <Animated.View style={[{ transformOrigin: "bottom" }, momoStyle]}>
            <Animated.View style={idleStyle}>
              <MomoAnimation source={idle} loop autoPlay />
            </Animated.View>
            <Animated.View className="absolute inset-0 w-[100%]" style={proudStyle}>
              <MomoAnimation source={proud} loop autoPlay />
            </Animated.View>
          </Animated.View>
        </Animated.View>
        <BottomFade className="h-[48%]" />
      </View>

      <Animated.View
        className="px-6"
        style={{ paddingBottom: bottomSpace }}
        
      >
        <MainButton
          label={step === "remember" ? "What else?" : "Let’s set it up"}
          onPress={() => {
            if (step === "remember") goTo("remind");
            else if (step === "remind") openSetup();
          }}
        />
      </Animated.View>
    </View>
  );
}
