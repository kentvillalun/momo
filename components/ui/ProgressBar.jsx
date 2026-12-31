import { View } from "react-native";

export const ProgressBar = ({ progress }) => {
  return (
    <View
      className="h-2.5 rounded-full bg-line overflow-hidden"
      accessibilityRole="progressbar"
      accessibilityLabel="Setup progress"
      accessibilityValue={{ min: 0, max: 100, now: progress }}
    >
      <View
        className="h-full rounded-full bg-accent"
        style={{ width: `${progress}%` }}
      />
    </View>
  );
};
