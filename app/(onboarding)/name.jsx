import { router } from "expo-router";
import { useEffect, useRef } from "react";
import {
  KeyboardAvoidingView,
  Text,
  TextInput,
  useColorScheme,
  View,
} from "react-native";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MomoAnimation } from "../../components/MomoAnimation";
import { OnboardingTopBar } from "../../components/navigation/OnboardingTopBar";
import { BottomFade } from "../../components/ui/BottomFade";
import { MainButton } from "../../components/ui/MainButton";
import { useOnboarding } from "../../context/OnboardingContext";

export default function NameScreen() {
  const { nickname, setNickname } = useOnboarding();
  const input = useRef(null);
  const insets = useSafeAreaInsets();
  const theme = useColorScheme();

  const idle = require("../../assets/momo/animated/idle.json");
  const hasName = nickname.trim().length > 0;
  const bottomSpace = Math.max(insets.bottom, 16);

  useEffect(() => {
    const timer = setTimeout(() => input.current?.focus(), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={16 - bottomSpace}
      className="flex-1 bg-page"
      style={{ paddingTop: insets.top }}
    >
      <OnboardingTopBar />

      <View className="flex-1 px-6 pt-14 pb-4">
        <Animated.View
          entering={FadeIn.duration(300).delay(300)}
          className="h-[241px] shrink aspect-square self-center"
        >
          <MomoAnimation source={idle} autoPlay loop />
          <BottomFade className="h-[39%]" />
        </Animated.View>

        <Animated.View
          entering={FadeInDown.duration(300).delay(450)}
          className="gap-1 -mt-7"
        >
          <Text className="font-title text-[28px] leading-[34px] text-center text-ink">
            What should I call you?
          </Text>
          <Text className="font-body text-[17px] leading-[22px] text-center text-muted">
            I’ll use it when I talk to you.
          </Text>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.duration(300).delay(600)}
          className="mt-4"
        >
          <TextInput
            ref={input}
            value={nickname}
            onChangeText={setNickname}
            placeholder="Your name"
            placeholderTextColor={theme === "dark" ? "#b9b0b5" : "#6b6368"}
            selectionColor={theme === "dark" ? "#d9bedd" : "#7a4683"}
            className="p-0 font-title text-[46px] text-center text-accent"
            autoCapitalize="words"
            autoCorrect={false}
            textContentType="givenName"
            returnKeyType="next"
            accessibilityLabel="Your name"
          />
        </Animated.View>
      </View>

      <Animated.View
        entering={FadeInDown.duration(300).delay(600)}
        className="px-6"
        style={{ paddingBottom: bottomSpace }}
      >
        <MainButton
          label="Next"
          disabled={!hasName}
          onPress={() => {
            setNickname(nickname.trim());
            router.push("/intro-welcome");
          }}
        />
      </Animated.View>
    </KeyboardAvoidingView>
  );
}
