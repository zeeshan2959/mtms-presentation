/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from "react";

const PresentationModeContext = createContext(null);

export const VIEW_MODES = {
  PRESENTATION: "presentation",
  SIMPLE: "simple",
};

export function PresentationModeProvider({ children, totalSlides = 13 }) {
  const [viewMode, setViewMode] = useState(VIEW_MODES.PRESENTATION);
  const [currentIndex, setCurrentIndex] = useState(0);

  const isSimpleMode = viewMode === VIEW_MODES.SIMPLE;
  const isPresentationMode = viewMode === VIEW_MODES.PRESENTATION;

  const value = useMemo(
    () => ({
      viewMode,
      setViewMode,
      isSimpleMode,
      isPresentationMode,
      currentIndex,
      setCurrentIndex,
      totalSlides,
    }),
    [viewMode, isSimpleMode, isPresentationMode, currentIndex, totalSlides]
  );

  return (
    <PresentationModeContext.Provider value={value}>
      {children}
    </PresentationModeContext.Provider>
  );
}

export function usePresentationMode() {
  const ctx = useContext(PresentationModeContext);
  if (!ctx) {
    throw new Error("usePresentationMode must be used inside PresentationModeProvider");
  }
  return ctx;
}

export function useOptionalPresentationMode() {
  return useContext(PresentationModeContext);
}
