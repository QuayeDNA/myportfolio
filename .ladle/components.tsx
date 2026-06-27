import type { GlobalProvider } from "@ladle/react";
import "../src/index.css";
import { ModeProvider } from "../src/contexts/ModeContext";
import { ThemeProvider } from "../src/contexts/ThemeContext";

export const Provider: GlobalProvider = ({ children }) => {
  return (
    <ThemeProvider>
      <ModeProvider>{children}</ModeProvider>
    </ThemeProvider>
  );
};
