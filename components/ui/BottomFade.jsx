import { useColorScheme, View } from "react-native";

export const BottomFade = ({ className }) => {
  const theme = useColorScheme();

  const page = theme === "dark" ? "#302a2d" : "#fafafa";

  return (
    <View
      pointerEvents="none"
      className={`absolute left-0 right-0 bottom-0 ${className}`}
      style={{
        backgroundImage: `linear-gradient(to bottom, ${page}00 0%, ${page} 68%)`,
      }}
    />
  );
};
