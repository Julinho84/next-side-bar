import React, { createContext, useContext, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

const ScreenWidthContext = createContext<number | null>(null);

export const ScreenWidthProvider = ({ children }: { children: React.ReactNode }) => {

  const { data: screenWidth } = useQuery({
    queryKey: ["screenWidth"],
    queryFn: () => new Promise<number>((resolve) => {
      const handleResize = () => resolve(window.innerWidth);
      handleResize(); // Set initial screen width
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize); // Cleanup
    }),
    initialData: typeof window !== "undefined" ? window.innerWidth : null, // Set initial data
  });

  return (
    <ScreenWidthContext.Provider value={screenWidth}>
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