import React, { createContext, useContext, useState, useEffect } from "react";

type DialogContextType = {
    isSettingsOpen: boolean
    setIsSettingsOpen: (open: boolean) => void
  }

const DialogContext = createContext<DialogContextType | null>(null);

export const DialogProvider = ({ children }: { children: React.ReactNode }) => {

 const [isSettingsOpen, setIsSettingsOpen] = React.useState<boolean>(false)
 const value = {
    isSettingsOpen,
    setIsSettingsOpen,
  }
  return (
    <DialogContext.Provider value={value}>
      {children}
    </DialogContext.Provider>
  );
};

export const useDialogWidth = () => {
  const context = useContext(DialogContext);
  if (context === null) {
    throw new Error("useDialogWidth must be used within a DialogProvider");
  }
  return context;
};