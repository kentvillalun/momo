import LottieView from "lottie-react-native";
import { useColorScheme } from "react-native";

export const MomoAnimation = ({ ref, source, ...props }) => {
  const theme = useColorScheme();

  const shadow = theme === "dark" ? "#1f1a1d" : "#d9d9e0";
  return (
    <LottieView
      ref={ref}
      source={source}
      style={{ width: "100%", aspectRatio: 1 }}
      colorFilters={[{ keypath: "Ground_Shadow", color: shadow }]}
      {...props}
    />
  );
};
