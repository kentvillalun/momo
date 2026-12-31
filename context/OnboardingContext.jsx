import { createContext, useContext, useState } from "react";

const OnboardingContext = createContext(null);

export const OnboardingProvider = ({ children }) => {
  const [nickname, setNickname] = useState("");
  const [type, setType] = useState(null);
  const [name, setName] = useState(null);
  const [addedNames, setAddedNames] = useState([]);
  const [schedule, setSchedule] = useState(null);

  return (
    <OnboardingContext.Provider
      value={{
        nickname,
        setNickname,
        type,
        setType,
        name,
        setName,
        addedNames,
        setAddedNames,
        schedule,
        setSchedule,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => useContext(OnboardingContext);
