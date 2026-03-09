import React, { useState, useEffect, useRef } from "react";
import { ChevronDown, Palette, Settings, Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "./useTheme";
import type { ThemeType, ColorScheme, FontFamily, TextColor, ColorMode } from "./themeContext";

interface ThemeSelectorProps {
  variant?: "sidebar" | "header";
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ variant = "sidebar" }) => {
  const { theme, setTheme, setColorScheme, setFontFamily, setTextColor, setColorMode } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const themes: { value: ThemeType; label: string }[] = [
    { value: "default", label: "Default" },
    { value: "scaled", label: "Scaled" },
    { value: "mono", label: "Mono" },
  ];

  const colors: { value: ColorScheme; label: string; colorClass: string }[] = [
    { value: "blue", label: "Blue", colorClass: "bg-blue-500" },
    { value: "green", label: "Green", colorClass: "bg-green-500" },
    { value: "amber", label: "Amber", colorClass: "bg-amber-500" },
    { value: "rose", label: "Rose", colorClass: "bg-rose-500" },
    { value: "purple", label: "Purple", colorClass: "bg-purple-500" },
    { value: "orange", label: "Orange", colorClass: "bg-orange-500" },
    { value: "teal", label: "Teal", colorClass: "bg-teal-500" },
  ];

  const fonts: { value: FontFamily; label: string; sample: string }[] = [
    { value: "inter", label: "Inter", sample: "Inter" },
    { value: "roboto", label: "Roboto", sample: "Roboto" },
    { value: "poppins", label: "Poppins", sample: "Poppins" },
    { value: "source-code-pro", label: "Source Code", sample: "Source" },
    { value: "playfair-display", label: "Playfair", sample: "Playfair" },
  ];

  const textColors: { value: TextColor; label: string; description: string }[] = [
    { value: "auto", label: "Auto", description: "Theme-based" },
    { value: "warm", label: "Warm", description: "Yellow undertones" },
    { value: "cool", label: "Cool", description: "Blue undertones" },
    { value: "neutral", label: "Neutral", description: "Pure grays" },
  ];

  const colorModes: { value: ColorMode; label: string; description: string; icon: string }[] = [
    { value: "auto", label: "Auto", description: "System preference", icon: "🖥️" },
    { value: "light", label: "Light", description: "Always light", icon: "☀️" },
    { value: "dark", label: "Dark", description: "Always dark", icon: "🌙" },
  ];

  const handleThemeChange = (newTheme: ThemeType) => {
    setTheme(newTheme);
    setIsOpen(false);
  };

  const handleColorChange = (newColor: ColorScheme) => {
    setColorScheme(newColor);
    setIsOpen(false);
  };

  const handleFontChange = (newFont: FontFamily) => {
    setFontFamily(newFont);
    setIsOpen(false);
  };

  const handleTextColorChange = (newTextColor: TextColor) => {
    setTextColor(newTextColor);
    setIsOpen(false);
  };

  const handleColorModeChange = (newColorMode: ColorMode) => {
    setColorMode(newColorMode);
    setIsOpen(false);
  };

  if (variant === "header") {
    return (
      <div className="relative " ref={dropdownRef}>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 h-8 px-3 text-muted-foreground hover:text-foreground hover:bg-muted/50 data-[state=open]:bg-muted/50"
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          <Palette className="h-4 w-4" />
          <span className="capitalize text-sm font-medium">{theme.theme}</span>
          <ChevronDown className={`h-3 w-3 opacity-50 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </Button>

        {isOpen && (
          <div className="absolute top-full right-0 mt-1 w-80 bg-popover border border-border rounded-lg shadow-lg z-50 p-4 animate-in fade-in-0 zoom-in-95">
            <div className="space-y-4 max-h-96 overflow-y-auto">
              <div>
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2 text-foreground">
                  <Settings className="h-4 w-4" />
                  Theme Style
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  {themes.map((themeOption) => (
                    <Button
                      key={themeOption.value}
                      variant={theme.theme === themeOption.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleThemeChange(themeOption.value)}
                      className="text-xs h-8 justify-center transition-colors"
                    >
                      {themeOption.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2 text-foreground">
                  <Palette className="h-4 w-4" />
                  Color Scheme
                </h4>
                <div className="grid grid-cols-4 gap-2">
                  {colors.map((color) => (
                    <Button
                      key={color.value}
                      variant={theme.colorScheme === color.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleColorChange(color.value)}
                      className="text-xs h-8 flex items-center justify-center gap-2 transition-colors"
                    >
                      <div className={`w-3 h-3 rounded-full ${color.colorClass} ring-1 ring-border`} />
                      <span className="text-xs">{color.label}</span>
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2 text-foreground">
                  <Type className="h-4 w-4" />
                  Font Family
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {fonts.map((font) => (
                    <Button
                      key={font.value}
                      variant={theme.fontFamily === font.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleFontChange(font.value)}
                      className={`text-xs h-8 justify-center transition-colors ${theme.fontFamily === font.value ? `font-${font.value}` : ''}`}
                      style={theme.fontFamily === font.value ? { fontFamily: font.sample } : {}}
                    >
                      {font.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2 text-foreground">
                  <Palette className="h-4 w-4" />
                  Text Color
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {textColors.map((textColor) => (
                    <Button
                      key={textColor.value}
                      variant={theme.textColor === textColor.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleTextColorChange(textColor.value)}
                      className="text-xs h-8 flex items-center justify-between transition-colors"
                    >
                      <span>{textColor.label}</span>
                      <span className="text-xs opacity-70">{textColor.description}</span>
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2 text-foreground">
                  <Settings className="h-4 w-4" />
                  Color Mode
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  {colorModes.map((colorMode) => (
                    <Button
                      key={colorMode.value}
                      variant={theme.colorMode === colorMode.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleColorModeChange(colorMode.value)}
                      className="text-xs h-8 flex items-center justify-center gap-2 transition-colors"
                    >
                      <span className="text-sm">{colorMode.icon}</span>
                      <span>{colorMode.label}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Theme Selection */}
      <div className="space-y-2">
        <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Theme
        </h4>
        <div className="grid grid-cols-3 gap-2">
          {themes.map((themeOption) => (
            <Button
              key={themeOption.value}
              variant={theme.theme === themeOption.value ? "default" : "outline"}
              size="sm"
              onClick={() => handleThemeChange(themeOption.value)}
              className="text-xs h-8"
            >
              {themeOption.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Color Selection */}
      <div className="space-y-2">
        <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Colors
        </h4>
        <div className="grid grid-cols-4 gap-2">
          {colors.map((color) => (
            <Button
              key={color.value}
              variant={theme.colorScheme === color.value ? "default" : "outline"}
              size="sm"
              onClick={() => handleColorChange(color.value)}
              className="text-xs h-8 flex items-center gap-2"
            >
              <div className={`w-3 h-3 rounded-full ${color.colorClass}`} />
              {color.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};