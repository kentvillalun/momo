import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import { Text, useColorScheme, View } from "react-native";
import Animated, { FadeIn, FadeInDown, FadeOut } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FloorScene } from "../../components/FloorScene";
import { MomoAnimation } from "../../components/MomoAnimation";
import { OnboardingTopBar } from "../../components/navigation/OnboardingTopBar";
import { MainButton } from "../../components/ui/MainButton";
import { useOnboarding } from "../../context/OnboardingContext";

export default function IntroWelcome() {
  const insets = useSafeAreaInsets();
  const theme = useColorScheme();
  const { nickname } = useOnboarding();
  const bottomSpace = Math.max(insets.bottom, 16);
  const [step, setStep] = useState("question");

  const curious = require("../../assets/momo/animated/curious.json");
  const comforting =
    theme === "dark"
      ? require("../../assets/momo/still/comforting-dark.svg")
      : require("../../assets/momo/still/comforting.svg");
  const vial =
    theme === "dark"
      ? require("../../assets/objects/vial-and-pill-dark.svg")
      : require("../../assets/objects/vial-and-pill.svg");

  return (
    <View className="flex-1 bg-page">
      <OnboardingTopBar
        onBack={step === "notAlone" ? () => setStep("question") : undefined}
      />
      <Animated.View
        className="flex-[56%]"
        entering={FadeInDown.duration(300).delay(250)}
      >
        <FloorScene>
          {step === "question" && (
            <Animated.View
              className="absolute -bottom-2 -right-5 h-[78%] aspect-square"
              entering={FadeIn.duration(300).delay(550)}
              exiting={FadeOut.duration(200)}
            >
              <MomoAnimation source={curious} loop autoPlay />
            </Animated.View>
          )}
          {step === "notAlone" && (
            <Animated.View
              className="absolute bottom-0 -right-5 h-[78%] aspect-square"
              entering={FadeIn.duration(300).delay(250)}
              exiting={FadeOut.duration(200)}
            >
              <Image
                source={comforting}
                style={{ width: "100%", aspectRatio: 1 }}
                contentFit="contain"
              />
            </Animated.View>
          )}
          <View className="absolute left-3 bottom-2 h-[29%]">
            <Image
              source={vial}
              style={{ height: "100%", aspectRatio: 129 / 138 }}
              contentFit="contain"
            />
          </View>
        </FloorScene>
      </Animated.View>

      <View className="flex-[44%] min-h-[331px] gap-8 px-6 pt-5">
        {step === "question" && (
          <Animated.View
            className="flex-1 gap-4 justify-center"
            exiting={FadeOut.duration(200)}
          >
            <Animated.Text
              className="font-label text-ink text-[17px] leading-[22px]"
              entering={FadeInDown.duration(300).delay(450)}
            >
              Nice to meet you, {nickname}.
            </Animated.Text>
            <Animated.View
              className="gap-2"
              entering={FadeInDown.duration(300).delay(800)}
            >
              <Text className="font-body text-muted text-[17px] leading-[22px]">
                Ever stop and wonder,
              </Text>
              <Text className="font-title text-ink text-[46px] leading-[50px]">
                “Did I already take it?”
              </Text>
            </Animated.View>
          </Animated.View>
        )}
        {step === "notAlone" && (
          <Animated.View
            className="flex-1 gap-4 justify-center"
            exiting={FadeOut.duration(200)}
          >
            <View className="gap-2">
              <Animated.Text
                className="font-title text-ink text-[46px] leading-[50px]"
                entering={FadeInDown.duration(300).delay(400)}
              >
                You’re not{"\n"}alone, {nickname}.
              </Animated.Text>
              <Animated.Text
                className="font-body text-muted text-[17px] leading-[22px]"
                entering={FadeInDown.duration(300).delay(700)}
              >
                It happens to a lot of people.{"\n"}That’s why I’m here.
              </Animated.Text>
            </View>
          </Animated.View>
        )}
        <Animated.View
          style={{ paddingBottom: bottomSpace }}
          entering={FadeInDown.duration(300).delay(1100)}
        >
          <MainButton
            label={step === "question" ? "Yes, I do" : "Tell me more"}
            onPress={() => {
              if (step === "question") setStep("notAlone");
              else if (step === "notAlone") router.push("/intro-help");
            }}
          />
        </Animated.View>
      </View>
    </View>
  );
}
