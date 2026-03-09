import { createContext } from "react";

export type ThemeType = "default" | "scaled" | "mono";
export type ColorScheme = "blue" | "green" | "amber" | "rose" | "purple" | "orange" | "teal";
export type FontFamily = "inter" | "roboto" | "poppins" | "source-code-pro" | "playfair-display";
export type TextColor = "auto" | "warm" | "cool" | "neutral";
export type ColorMode = "light" | "dark" | "auto";

export interface ThemeConfig {
  theme: ThemeType;
  colorScheme: ColorScheme;
  fontFamily: FontFamily;
  textColor: TextColor;
  colorMode: ColorMode;
}

export const ThemeContext = createContext<{
  theme: ThemeConfig;
  setTheme: (theme: ThemeType) => void;
  setColorScheme: (colorScheme: ColorScheme) => void;
  setFontFamily: (fontFamily: FontFamily) => void;
  setTextColor: (textColor: TextColor) => void;
  setColorMode: (colorMode: ColorMode) => void;
  setThemeConfig: (config: ThemeConfig) => void;
}>({
  theme: { theme: "default", colorScheme: "blue", fontFamily: "inter", textColor: "auto", colorMode: "auto" },
  setTheme: () => {},
  setColorScheme: () => {},
  setFontFamily: () => {},
  setTextColor: () => {},
  setColorMode: () => {},
  setThemeConfig: () => {}
});