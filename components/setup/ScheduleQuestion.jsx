import { Text, View } from "react-native";
import Animated, {
  FadeInLeft,
  FadeInRight,
  FadeOutLeft,
  FadeOutRight,
} from "react-native-reanimated";
import { useOnboarding } from "../../context/OnboardingContext";
import { ScheduleCard } from "../ui/ScheduleCard";

export const ScheduleQuestion = ({ goingBack }) => {
  const { name, schedule, setSchedule } = useOnboarding();

  return (
    <Animated.View
      className="flex-1 gap-8"
      exiting={(goingBack ? FadeOutRight : FadeOutLeft).duration(150)}
      entering={(goingBack ? FadeInLeft : FadeInRight).duration(250).delay(150)}
    >
      <View className="px-6 gap-2">
        <Text className="font-title text-[34px] leading-[41px] text-ink">
          When do you take{"\n"}
          {name}?
        </Text>
        <Text className="font-body text-[17px] leading-[22px] text-muted">
          You can change this later.
        </Text>
      </View>

      <View className="flex-1 gap-6">
        <View className="flex-1 gap-4 px-6">
          <ScheduleCard
            schedule="setTime"
            onPress={() => setSchedule("set-times")}
            selected={schedule === "set-times"}
          />
          <ScheduleCard
            schedule="noSchedule"
            onPress={() => setSchedule("as-needed")}
            selected={schedule === "as-needed"}
          />
        </View>
      </View>
    </Animated.View>
  );
};
