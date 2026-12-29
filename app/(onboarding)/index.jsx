import { useEffect, useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import Animated, { FadeOut, FadeIn } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { MomoAnimation } from "../../components/MomoAnimation";
import { MainButton } from "../../components/ui/MainButton";
import { useColorScheme } from "react-native";
import { router } from "expo-router";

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
    <View className="flex-1 bg-page flex-col justify-evenly">
      <View className="bg-wall flex-[56%] overflow-hidden relative">
        <View className="absolute top-[75%] self-center aspect-square w-[370%] rounded-full bg-page" />

        {state !== "stretching" && state !== "awake" && (
          <Animated.View
            exiting={FadeOut.duration(200)}
            className="absolute -bottom-5 w-full"
          >
            <MomoAnimation
              ref={animation}
              onAnimationFinish={handleFinish}
              source={state === "noticed" ? noticed : asleep}
              autoplay
              loop={!(state === "noticed")}
            />
          </Animated.View>
        )}

        {state === "stretching" && (
          <Animated.View
            entering={FadeIn.duration(200).delay(300)}
            exiting={FadeOut.duration(350)}
            className="absolute bottom-0 w-full"
          >
            <Image
              source={stretching}
              style={{ width: "100%", aspectRatio: 1.5 }}
              contentFit="contain"
            />
          </Animated.View>
        )}

        {state === "awake" && (
          <Animated.View
            entering={FadeIn.duration(400).delay(450)}
            className="absolute -bottom-5 w-full"
          >
            <MomoAnimation source={idle} autoPlay loop />
          </Animated.View>
        )}
      </View>

      {(state === "asleep" || state === "noticed" || state === "waiting") && (
        <Animated.View
          exiting={FadeOut.duration(200)}
          className="flex-[44%] min-h-[331px]"
        >
          <Pressable
            className="flex-1 justify-center items-evenly"
            onPress={handlePress}
          >
            <View className="flex-1" />
            <View className="flex-1" />
            <Text className="font-label flex-1 leading-[22px] text-accent text-center text-[17px]">
              {state === "asleep" ? "Tap to wake Momo" : "Tap again"}
            </Text>
          </Pressable>
        </Animated.View>
      )}

      {state === "stretching" && (
        <View className="flex-[44%] min-h-[331px]"></View>
      )}

      {state === "awake" && (
        <View className="flex-[44%] min-h-[331px] px-6">
          <View className="flex-1 justify-center gap-[35px]">
            <View className="gap-3 text-center">
              <Animated.Text
                className="font-title text-[46px] text-ink text-center leading-[50px]"
                entering={FadeIn.duration(300).delay(850)}
              >
                Oh, hi there!
              </Animated.Text>
              <Animated.Text
                className="font-body text-[17px] text-muted text-center leading-[22px]"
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
                label="Get Started"
                onPress={() => router.push("/name")}
              />
              <Pressable
                className="transition-colors ease-out duration-[120ms]"
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setState("asleep");
                }}
              >
                <Text className="text-accent text-center font-label leading-[22px] text-[17px]">
                  I've used Momo before
                </Text>
              </Pressable>
            </Animated.View>
          </View>
        </View>
      )}
    </View>
  );
}
