import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Pressable, Text, useColorScheme, View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { FloorScene } from "../../components/FloorScene";
import { MomoAnimation } from "../../components/MomoAnimation";
import { MainButton } from "../../components/ui/MainButton";

export default function WelcomeScreen() {
  const [state, setState] = useState("asleep");
  const animation = useRef(null);
  const theme = useColorScheme();

  useEffect(() => {
    if (state === "noticed") {
      animation.current?.play(140, 360);
    }
  }, [state]);

  const handleFinish = (isCancelled) => {
    if (!isCancelled && state === "noticed") setState("waiting");
  };

  const handlePress = () => {
    if (state === "asleep") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setState("noticed");
    } else if (state === "noticed" || state === "waiting") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setState("stretching");
    }
  };

  useEffect(() => {
    if (state !== "stretching") return;

    const timer = setTimeout(() => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft);
      setState("awake");
    }, 1500);
    return () => clearTimeout(timer);
  }, [state]);

  const asleep = require("../../assets/momo/animated/sleep-loop.json");
  const noticed = require("../../assets/momo/animated/sleep-notice.json");
  const idle = require("../../assets/momo/animated/idle.json");

  const stretching =
    theme === "dark"
      ? require("../../assets/momo/still/stretch-dark.svg")
      : require("../../assets/momo/still/stretch.svg");

  return (
    <View className="flex-1 bg-page">
      <FloorScene>
        {state !== "stretching" && state !== "awake" && (
          <Animated.View
            exiting={FadeOut.duration(200)}
            className="absolute -bottom-[4%] h-[82%] aspect-square self-center"
          >
            <MomoAnimation
              ref={animation}
              onAnimationFinish={handleFinish}
              source={state === "noticed" ? noticed : asleep}
              autoPlay={state !== "noticed"}
              loop={state !== "noticed"}
            />
          </Animated.View>
        )}

        {state === "stretching" && (
          <Animated.View
            entering={FadeIn.duration(200).delay(300)}
            exiting={FadeOut.duration(350)}
            className="absolute bottom-0 h-[55%] self-center"
          >
            <Image
              source={stretching}
              style={{ height: "100%", aspectRatio: 1.5 }}
              contentFit="contain"
            />
          </Animated.View>
        )}

        {state === "awake" && (
          <Animated.View
            entering={FadeIn.duration(400).delay(450)}
            className="absolute -bottom-[4%] h-[82%] aspect-square self-center"
          >
            <MomoAnimation source={idle} autoPlay loop />
          </Animated.View>
        )}
      </FloorScene>

      {(state === "asleep" || state === "noticed" || state === "waiting") && (
        <Animated.View
          exiting={FadeOut.duration(200)}
          className="flex-[44%] min-h-[331px]"
        >
          <Pressable
            className="flex-1 justify-end pb-20"
            onPress={handlePress}
            accessibilityRole="button"
          >
            <Text className="font-label leading-[22px] text-accent text-center text-[17px]">
              {state === "asleep" ? "Tap to wake Momo" : "Tap again"}
            </Text>
          </Pressable>
        </Animated.View>
      )}

      {state === "stretching" && (
        <View className="flex-[44%] min-h-[331px]" />
      )}

      {state === "awake" && (
        <View className="flex-[44%] min-h-[331px] px-6">
          <View className="flex-1 justify-center gap-[35px]">
            <View className="gap-3">
              <Animated.Text
                className="font-title text-[46px] text-ink text-center leading-[50px]"
                entering={FadeIn.duration(300).delay(850)}
              >
                Oh, hi there!
              </Animated.Text>
              <Animated.Text
                className="font-body text-[17px] text-muted text-center leading-[22px] max-w-[280px] self-center"
                entering={FadeIn.duration(300).delay(1150)}
              >
                I’m Momo. I’ll help you remember your medicine.
              </Animated.Text>
            </View>

            <Animated.View
              className="gap-6"
              entering={FadeIn.duration(300).delay(1450)}
            >
              <MainButton
                label="Get started"
                onPress={() => router.push("/name")}
              />
              <Pressable
                className="transition-opacity opacity-100 active:opacity-60 ease-out duration-[120ms]"
                hitSlop={11}
                accessibilityRole="button"
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setState("asleep");
                }}
              >
                <Text className="text-accent text-center font-label leading-[22px] text-[17px]">
                  I’ve used Momo before
                </Text>
              </Pressable>
            </Animated.View>
          </View>
        </View>
      )}
    </View>
  );
}
