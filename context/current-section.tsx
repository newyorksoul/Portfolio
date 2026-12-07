"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { SectionName } from "@/lib/types";

type CurrentSectionContextType = {
  currentSection: SectionName;
  setCurrentSection: React.Dispatch<React.SetStateAction<SectionName>>;
  /** Lets the observers stand down briefly after a nav click. */
  timeOfLastClick: number;
  setTimeOfLastClick: React.Dispatch<React.SetStateAction<number>>;
  /** For nav clicks: highlight the section now and hold off the observers while scrolling there. */
  selectSection: (name: SectionName) => void;
};

const CurrentSectionContext = createContext<CurrentSectionContextType | null>(null);

export default function CurrentSectionContextProvider({ children }: { children: React.ReactNode }) {
  const [currentSection, setCurrentSection] = useState<SectionName>("Home");
  const [timeOfLastClick, setTimeOfLastClick] = useState(0);

  const selectSection = useCallback((name: SectionName) => {
    setCurrentSection(name);
    setTimeOfLastClick(Date.now());
  }, []);

  const value = useMemo(
    () => ({ currentSection, setCurrentSection, timeOfLastClick, setTimeOfLastClick, selectSection }),
    [currentSection, timeOfLastClick, selectSection],
  );

  return <CurrentSectionContext.Provider value={value}>{children}</CurrentSectionContext.Provider>;
}

export function useCurrentSectionContext() {
  const context = useContext(CurrentSectionContext);
  if (context === null) {
    throw new Error("useCurrentSectionContext must be used within a CurrentSectionContextProvider");
  }
  return context;
}
