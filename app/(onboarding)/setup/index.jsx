import { useState } from "react";
import { View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { OnboardingTopBar } from "../../../components/navigation/OnboardingTopBar";
import { PickQuestion } from "../../../components/setup/PickQuestion";
import { TypeQuestion } from "../../../components/setup/TypeQuestion";
import { MainButton } from "../../../components/ui/MainButton";
import { useOnboarding } from "../../../context/OnboardingContext";

export default function SetupType() {
  const insets = useSafeAreaInsets();
  const { type, name } = useOnboarding();
  const [index, setIndex] = useState(0);

  const steps = [
    { id: "type", progress: 25, done: !!type },
    { id: "pick", progress: 48, done: !!name },
  ];

  const step = steps[index];

  const goNext = () => setIndex(index + 1);
  const goBack = () => setIndex(index - 1);

  return (
    <View
      className="flex-1 bg-page gap-8 justify-center"
      style={{ paddingTop: insets.top + 80 }}
    >
      <OnboardingTopBar
        progress={step.progress}
        onBack={index > 0 ? goBack : undefined}
      />

      {step.id === "type" && <TypeQuestion />}
      {step.id === "pick" && <PickQuestion />}

      <Animated.View
        entering={FadeInDown.duration(300).delay(950)}
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}
        className="px-6"
      >
        <MainButton label={"Next"} disabled={!step.done} onPress={goNext} />
      </Animated.View>
    </View>
  );
}
