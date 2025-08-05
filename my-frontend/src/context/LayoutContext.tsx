// src/context/LayoutContext.tsx
import React, { createContext, useContext, useState } from 'react';

const LayoutContext = createContext<{
  isCompact: boolean;
  toggleLayout: () => void;
}>({
  isCompact: false,
  toggleLayout: () => {},
});

export const LayoutProvider = ({ children }: { children: React.ReactNode }) => {
  const [isCompact, setIsCompact] = useState(false);

  const toggleLayout = () => setIsCompact((prev) => !prev);

  return (
    <LayoutContext.Provider value={{ isCompact, toggleLayout }}>
      {children}
    </LayoutContext.Provider>
  );
};

export const useLayout = () => useContext(LayoutContext);
