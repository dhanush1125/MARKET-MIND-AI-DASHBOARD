"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface GlobalContextType {
  activeAnalysis: any | null;
  setActiveAnalysis: (data: any | null) => void;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export function GlobalProvider({ children }: { children: React.ReactNode }) {
  const [activeAnalysis, setActiveAnalysisState] = useState<any | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("marketmind_active_analysis");
    if (saved) {
      try {
        setActiveAnalysisState(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved analysis");
      }
    }
    setIsLoaded(true);
  }, []);

  const setActiveAnalysis = (data: any | null) => {
    setActiveAnalysisState(data);
    if (data) {
      localStorage.setItem("marketmind_active_analysis", JSON.stringify(data));
    } else {
      localStorage.removeItem("marketmind_active_analysis");
    }
  };

  return (
    <GlobalContext.Provider value={{ activeAnalysis, setActiveAnalysis }}>
      {children}
    </GlobalContext.Provider>
  );
}

export function useGlobal() {
  const context = useContext(GlobalContext);
  if (context === undefined) {
    throw new Error("useGlobal must be used within a GlobalProvider");
  }
  return context;
}
