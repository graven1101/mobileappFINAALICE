import React, { createContext, useContext, useState, ReactNode } from "react";

export interface AppTheme {
  background: string;
  canvasDeep: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  borderStrong: string;
  text: string;
  textSecondary: string;
  subtext: string;
  muted: string;
  accent: string;
  accentInk: string;
  accentSoft: string;
  accentBorder: string;
  secondary: string;
  secondarySoft: string;
  danger: string;
  dangerText: string;
  dangerSoft: string;
  teal: string;
  amber: string;
  emerald: string;
  lightBg: string;
  switchTrackOff: string;
  switchThumbOff: string;
  cardVisaBg: string;
  cardMcBg: string;
  cardAmexBg: string;
}

export const colors: { dark: AppTheme; light: AppTheme } = {
  dark: {
    background: "#0d141d",
    canvasDeep: "#0b1017",
    surface: "#111923",
    surfaceElevated: "#151f2b",
    border: "#1c252f",
    borderStrong: "#2b3540",
    text: "#f5f8fb",
    textSecondary: "#e6edf3",
    subtext: "#9baab8",
    muted: "#768594",
    accent: "#a8ff5a",
    accentInk: "#0b1017",
    accentSoft: "rgba(168, 255, 90, 0.12)",
    accentBorder: "rgba(168, 255, 90, 0.35)",
    secondary: "#7ac6ff",
    secondarySoft: "rgba(122, 198, 255, 0.14)",
    danger: "#ff6b6b",
    dangerText: "#ff7b7b",
    dangerSoft: "rgba(255, 107, 107, 0.14)",
    teal: "#4ecdc4",
    amber: "#ffd93d",
    emerald: "#6bcb77",
    lightBg: "#151f2b",
    switchTrackOff: "#2b3540",
    switchThumbOff: "#9baab8",
    cardVisaBg: "#162620",
    cardMcBg: "#281c28",
    cardAmexBg: "#142233",
  },
  light: {
    background: "#f6f8f8",
    canvasDeep: "#eef2f2",
    surface: "#ffffff",
    surfaceElevated: "#ffffff",
    border: "#e0e6e8",
    borderStrong: "#ccd4d8",
    text: "#111a23",
    textSecondary: "#1a2630",
    subtext: "#516270",
    muted: "#6c7c89",
    accent: "#3d9918",
    accentInk: "#ffffff",
    accentSoft: "rgba(61, 153, 24, 0.10)",
    accentBorder: "rgba(61, 153, 24, 0.32)",
    secondary: "#0284c7",
    secondarySoft: "rgba(2, 132, 199, 0.10)",
    danger: "#dc2626",
    dangerText: "#dc2626",
    dangerSoft: "rgba(220, 38, 38, 0.10)",
    teal: "#0d9488",
    amber: "#d97706",
    emerald: "#16a34a",
    lightBg: "#eef2f2",
    switchTrackOff: "#ccd4d8",
    switchThumbOff: "#ffffff",
    cardVisaBg: "#162922",
    cardMcBg: "#2d1d2d",
    cardAmexBg: "#132436",
  },
};

interface ThemeContextType {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  theme: AppTheme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const theme = isDarkMode ? colors.dark : colors.light;

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode, theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};
