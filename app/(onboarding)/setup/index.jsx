import { useState } from "react";
import { View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { OnboardingTopBar } from "../../../components/navigation/OnboardingTopBar";
import { PickQuestion } from "../../../components/setup/PickQuestion";
import { ScheduleQuestion } from "../../../components/setup/ScheduleQuestion";
import { TypeQuestion } from "../../../components/setup/TypeQuestion";
import { MainButton } from "../../../components/ui/MainButton";
import { useOnboarding } from "../../../context/OnboardingContext";

export default function SetupType() {
  const insets = useSafeAreaInsets();
  const { type, name, schedule } = useOnboarding();
  const [index, setIndex] = useState(0);
  const [goingBack, setGoingBack] = useState(false);

  const steps = [
    { id: "type", progress: 25, done: !!type },
    { id: "pick", progress: 42, done: !!name },
    { id: "schedule", progress: 59, done: !!schedule },
  ];

  const step = steps[index];

  const goTo = (nextIndex) => {
    setGoingBack(nextIndex < index);
    requestAnimationFrame(() => setIndex(nextIndex));
  };

  const goNext = () => goTo(index + 1);
  const goBack = () => goTo(index - 1);

  return (
    <View
      className="flex-1 bg-page gap-8 justify-center"
      style={{ paddingTop: insets.top + 80 }}
    >
      <OnboardingTopBar
        progress={step.progress}
        onBack={index > 0 ? goBack : undefined}
      />

      {step.id === "type" && <TypeQuestion goingBack={goingBack} />}
      {step.id === "pick" && <PickQuestion goingBack={goingBack} />}
      {step.id === "schedule" && <ScheduleQuestion goingBack={goingBack} />}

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
