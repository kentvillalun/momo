import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { useRef, useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  useColorScheme,
  View,
} from "react-native";
import Animated, {
  FadeIn,
  FadeInLeft,
  FadeInRight,
  FadeOutLeft,
  FadeOutRight,
} from "react-native-reanimated";
import { useOnboarding } from "../../context/OnboardingContext";
import { suggestions } from "../../lib/suggestion";
import { BottomFade } from "../ui/BottomFade";

export const PickQuestion = ({ goingBack }) => {
  const { name, setName, type, addedNames, setAddedNames, setSchedule } =
    useOnboarding();
  const theme = useColorScheme();
  const [search, setSearch] = useState("");
  const inputRef = useRef(null);
  const [isTyping, setIsTyping] = useState(false);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  const joinedNames = [...suggestions, ...addedNames];
  const options = joinedNames.filter((s) => s.type === type);
  const mutedColor = theme === "dark" ? "#b9b0b5" : "#6b6368";
  const accentColor = theme === "dark" ? "#d9bedd" : "#7a4683";
  const searchIcon = require("../../assets/icons/search.svg");

  const query = search.trim().toLowerCase();
  const alreadyListed = options.some((o) => o.name.toLowerCase() === query);
  const canAdd = query !== "" && !alreadyListed;
  const searchedOptions = options.filter((opt) =>
    opt.name.toLowerCase().includes(query),
  );

  const handleSelect = (newName) => {
    Haptics.selectionAsync();
    if (newName !== name) setSchedule(null);
    setName(newName);
    setSearch("");
    inputRef.current.blur();
  };

  const handleAddName = () => {
    const newName = search.trim();
    setAddedNames([...addedNames, { name: newName, type: type }]);
    handleSelect(newName);
  };

  return (
    <Animated.View
      className="flex-1 gap-8"
      exiting={(goingBack ? FadeOutRight : FadeOutLeft).duration(150)}
      entering={(goingBack ? FadeInLeft : FadeInRight).duration(250).delay(150)}
    >
      <View className="px-6 gap-2">
        <Animated.Text
          className="font-title text-[34px] leading-[41px] text-ink"
          entering={FadeIn.duration(150)}
        >
          {isTyping ? `What’s it\ncalled?` : `Which one\ndo you take?`}
        </Animated.Text>
      </View>

      <View className="flex-1 gap-6">
        <View className="flex-1 gap-4 px-6">
          <View
            className="flex-row p-5 px-6 bg-card rounded-[22px] gap-2.5 items-center"
            style={{ borderCurve: "continuous" }}
          >
            <View>
              <Image
                source={searchIcon}
                style={{ width: 20, height: 20 }}
                tintColor={isTyping ? accentColor : mutedColor}
              />
            </View>

            <TextInput
              value={search}
              onChangeText={setSearch}
              ref={inputRef}
              selectionColor={theme === "dark" ? "#d9bedd" : "#7a4683"}
              placeholderTextColor={theme === "dark" ? "#b9b0b5" : "#6b6368"}
              className="flex-1 text-ink p-0 text-[17px] font-body"
              placeholder={
                isTyping ? "Type the name" : "Search or add your own"
              }
              autoCapitalize="words"
              onFocus={() => setIsTyping(true)}
              onBlur={() => setIsTyping(false)}
            />
          </View>

          <View className="flex-1">
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 64 }}
            >
              <View className="flex-row gap-x-2.5 gap-y-3 flex-wrap">
                {searchedOptions.map((opt) => (
                  <Pressable
                    accessibilityRole="button"
                    key={opt.name}
                    className={`py-5 px-6 rounded-[22px] transition-colors duration-press ease-out ${name === opt.name ? "bg-picked" : "bg-card"}`}
                    style={{ borderCurve: "continuous" }}
                    onPress={() => handleSelect(opt.name)}
                    accessibilityState={{ selected: name === opt.name }}
                  >
                    <Text
                      className={`font-label text-[17px] leading-[22px] transition-colors duration-press ease-out  ${name === opt.name ? "text-accent" : "text-ink"}`}
                    >
                      {opt.name}
                    </Text>
                  </Pressable>
                ))}

                {canAdd && (
                  <Pressable
                    className="py-5 px-6 rounded-[22px] bg-card"
                    style={{ borderCurve: "continuous" }}
                    onPress={handleAddName}
                    accessibilityRole="button"
                  >
                    <Text className="font-label text-[17px] leading-[22px] text-accent">
                      {`Add "${search.trim()}"`}
                    </Text>
                  </Pressable>
                )}

                {!isTyping && query === "" && (
                  <Pressable
                    className="py-5 px-6 rounded-[22px] bg-card"
                    style={{ borderCurve: "continuous" }}
                    onPress={handleFocus}
                    accessibilityRole="button"
                  >
                    <Text className="font-label text-[17px] leading-[22px] text-accent">
                      I can’t find mine
                    </Text>
                  </Pressable>
                )}
              </View>
            </ScrollView>
            <BottomFade className={"h-16"} />
          </View>
        </View>
      </View>
    </Animated.View>
  );
};
