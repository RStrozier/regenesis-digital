import { createContext, useContext } from "react";
import type { ReactNode } from "react"; // Import ReactNode as a type 
import { theme } from "../styles/theme";

// Create the ThemeContext with your theme object as the default value
const ThemeContext = createContext(theme);

interface ThemeProviderProps {
  children: ReactNode; // ReactNode represents any valid React child
}

// ThemeProvider component
export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => (
  <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
);

// Custom hook to use the theme
export const useTheme = () => useContext(ThemeContext);