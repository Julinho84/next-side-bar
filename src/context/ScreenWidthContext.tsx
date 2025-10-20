import React, { createContext, useContext, useState, useEffect } from "react";

type ScreenContextType = {
    screenWidth: number;
    agent: string;
  }

const ScreenWidthContext = createContext<ScreenContextType>({ } as ScreenContextType);

export const ScreenWidthProvider = ({ children }: { children: React.ReactNode }) => {
  const [screenWidth, setScreenWidth] = useState<number>(0);
  const [agent, setAgent] = useState<string>('');
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleResize = () => setScreenWidth(window.innerWidth);
      const agent = () => setAgent(navigator.userAgent);
      handleResize(); // Set initial screen width
      agent(); // Set initial user agent
      window.addEventListener("resize", handleResize);
      window.addEventListener("DOMContentLoaded", agent);
      return () => {
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("DOMContentLoaded", agent);
      }// Cleanup
        }
      }, []);

  return (
    <ScreenWidthContext.Provider value={{ screenWidth, agent }}>
      {children}
    </ScreenWidthContext.Provider>
  );
};

export const useScreenWidth = () => {
  const context = useContext(ScreenWidthContext);
  if (context === null) {
    throw new Error("useScreenWidth must be used within a ScreenWidthProvider");
  }
  return context;
};