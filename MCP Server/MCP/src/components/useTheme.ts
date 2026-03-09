import { useContext } from "react";
import { ThemeContext } from "./themeContext";

export const useTheme = () => {
  const context = useContext(ThemeContext) as {
    theme: { theme: string; colorScheme: string; fontFamily: string; textColor: string; colorMode: string };
    setTheme: (theme: string) => void;
    setColorScheme: (colorScheme: string) => void;
    setFontFamily: (fontFamily: string) => void;
    setTextColor: (textColor: string) => void;
    setColorMode: (colorMode: string) => void;
    setThemeConfig: (config: { theme: string; colorScheme: string; fontFamily: string; textColor: string; colorMode: string }) => void;
  };

  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return {
    theme: context.theme,
    setTheme: context.setTheme,
    setColorScheme: context.setColorScheme,
    setFontFamily: context.setFontFamily,
    setTextColor: context.setTextColor,
    setColorMode: context.setColorMode,
    setThemeConfig: context.setThemeConfig,
    // For backward compatibility, provide theme as string
    themeMode: context.theme.theme === "default" ? "light" : context.theme.theme === "scaled" ? "dark" : "light"
  };
};
