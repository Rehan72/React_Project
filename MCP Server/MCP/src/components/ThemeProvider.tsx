import React, { useState, useEffect } from "react";
import { ThemeContext, type ThemeConfig } from "./themeContext";

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeConfig, setThemeConfigState] = useState<ThemeConfig>({
    theme: "default",
    colorScheme: "blue",
    fontFamily: "inter",
    textColor: "auto",
    colorMode: "auto"
  });

  const setTheme = (theme: "default" | "scaled" | "mono") => {
    setThemeConfigState(prev => ({ ...prev, theme }));
  };

  const setColorScheme = (colorScheme: "blue" | "green" | "amber" | "rose" | "purple" | "orange" | "teal") => {
    setThemeConfigState(prev => ({ ...prev, colorScheme }));
  };

  const setFontFamily = (fontFamily: "inter" | "roboto" | "poppins" | "source-code-pro" | "playfair-display") => {
    setThemeConfigState(prev => ({ ...prev, fontFamily }));
  };

  const setTextColor = (textColor: "auto" | "warm" | "cool" | "neutral") => {
    setThemeConfigState(prev => ({ ...prev, textColor }));
  };

  const setColorMode = (colorMode: "light" | "dark" | "auto") => {
    setThemeConfigState(prev => ({ ...prev, colorMode }));
  };

  const setThemeConfig = (config: ThemeConfig) => {
    setThemeConfigState(config);
  };

  // Apply theme classes to document body for global theming
  useEffect(() => {
    const applyThemeClasses = () => {
      // Remove existing theme classes
      document.body.classList.remove('theme-default', 'theme-scaled', 'theme-mono');
      document.body.classList.remove('color-blue', 'color-green', 'color-amber', 'color-rose', 'color-purple', 'color-orange', 'color-teal');
      document.body.classList.remove('font-inter', 'font-roboto', 'font-poppins', 'font-source-code-pro', 'font-playfair-display');
      document.body.classList.remove('text-auto', 'text-warm', 'text-cool', 'text-neutral');
      document.body.classList.remove('mode-light', 'mode-dark', 'mode-auto');

      // Add current theme classes
      document.body.classList.add(`theme-${themeConfig.theme}`);
      document.body.classList.add(`color-${themeConfig.colorScheme}`);
      document.body.classList.add(`font-${themeConfig.fontFamily}`);
      document.body.classList.add(`text-${themeConfig.textColor}`);

      // Handle color mode - apply system preference for auto mode
      if (themeConfig.colorMode === 'auto') {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.body.classList.add(systemPrefersDark ? 'mode-dark' : 'mode-light');
      } else {
        document.body.classList.add(`mode-${themeConfig.colorMode}`);
      }

      // Also apply to html element for better CSS specificity
      document.documentElement.classList.remove('theme-default', 'theme-scaled', 'theme-mono');
      document.documentElement.classList.remove('color-blue', 'color-green', 'color-amber', 'color-rose', 'color-purple', 'color-orange', 'color-teal');
      document.documentElement.classList.remove('font-inter', 'font-roboto', 'font-poppins', 'font-source-code-pro', 'font-playfair-display');
      document.documentElement.classList.remove('text-auto', 'text-warm', 'text-cool', 'text-neutral');
      document.documentElement.classList.remove('mode-light', 'mode-dark', 'mode-auto');

      document.documentElement.classList.add(`theme-${themeConfig.theme}`);
      document.documentElement.classList.add(`color-${themeConfig.colorScheme}`);
      document.documentElement.classList.add(`font-${themeConfig.fontFamily}`);
      document.documentElement.classList.add(`text-${themeConfig.textColor}`);

      // Apply the same color mode logic to html element
      if (themeConfig.colorMode === 'auto') {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.classList.add(systemPrefersDark ? 'mode-dark' : 'mode-light');
      } else {
        document.documentElement.classList.add(`mode-${themeConfig.colorMode}`);
      }
    };

    // Apply classes immediately
    applyThemeClasses();

    // Listen for system preference changes when in auto mode
    let mediaQuery: MediaQueryList | null = null;
    if (themeConfig.colorMode === 'auto') {
      mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => applyThemeClasses();
      mediaQuery.addEventListener('change', handleChange);
    }

    return () => {
      if (mediaQuery) {
        mediaQuery.removeEventListener('change', applyThemeClasses);
      }
    };
  }, [themeConfig]);

  return (
    <ThemeContext.Provider value={{ theme: themeConfig, setTheme, setColorScheme, setFontFamily, setTextColor, setColorMode, setThemeConfig }}>
      <div className={`theme-${themeConfig.theme} color-${themeConfig.colorScheme} font-${themeConfig.fontFamily} text-${themeConfig.textColor} mode-${themeConfig.colorMode} min-h-screen`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};
