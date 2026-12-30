import { useState, createContext, useContext } from "react";

const OnboardingContext = createContext(null);

export const OnboardingProvider = ({ children }) => {
  const [name, setName] = useState("");

  return (
    <OnboardingContext.Provider value={{ name, setName }}>
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => useContext(OnboardingContext);
