import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { OnboardingTopBar } from "../../../components/navigation/OnboardingTopBar";

export default function PickPage() {
  const insets = useSafeAreaInsets();
  return (
    <View
      className="flex-1 bg-page gap-8 justify-center"
      style={{ paddingTop: insets.top + 80 }}
    >
      <OnboardingTopBar addSkip={false} />
    </View>
  );
}
