import React, { ReactNode } from "react";

// Basic ThemeProvider for context, can be expanded as needed
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  return <>{children}</>;
};
