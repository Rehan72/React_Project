import React from "react";
import { useTheme } from "./useTheme";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

const Master: React.FC = () => {
  const { theme } = useTheme();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="text-sm text-muted-foreground">
          <div>Theme: <span className="font-medium capitalize">{theme.theme}</span></div>
          <div>Color: <span className="font-medium capitalize">{theme.colorScheme}</span></div>
          <div>Font: <span className="font-medium capitalize">{theme.fontFamily.replace('-', ' ')}</span></div>
          <div>Text: <span className="font-medium capitalize">{theme.textColor}</span></div>
          <div>Mode: <span className="font-medium capitalize">{theme.colorMode}</span></div>
        </div>
      </div>

      {/* Demo Cards to show theming across the app */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-2">Theme Demo Card</h3>
          <p className="text-muted-foreground mb-4">
            This card demonstrates how theming affects all components across the application.
          </p>
          <Button className="w-full">Primary Button</Button>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-2">Color Scheme Test</h3>
          <p className="text-muted-foreground mb-4">
            The color scheme changes should be visible in backgrounds, text, and accent colors.
          </p>
          <div className="flex gap-2">
            <div className="w-4 h-4 rounded-full bg-primary"></div>
            <div className="w-4 h-4 rounded-full bg-accent"></div>
            <div className="w-4 h-4 rounded-full bg-muted"></div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-2">Interactive Elements</h3>
          <p className="text-muted-foreground mb-4">
            Buttons, inputs, and other interactive elements should reflect the theme.
          </p>
          <Button variant="outline" className="w-full">Outline Button</Button>
        </Card>
      </div>

      {/* Typography Showcase */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Typography Showcase</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-medium mb-2 text-muted-foreground">Font Family Samples:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div className="p-3 border rounded-lg">
                <div className="font-inter text-sm">Inter - Modern & Clean</div>
              </div>
              <div className="p-3 border rounded-lg">
                <div className="font-roboto text-sm">Roboto - Friendly & Readable</div>
              </div>
              <div className="p-3 border rounded-lg">
                <div className="font-poppins text-sm">Poppins - Geometric & Stylish</div>
              </div>
              <div className="p-3 border rounded-lg">
                <div className="font-source-code-pro text-sm">Source Code Pro - Technical</div>
              </div>
              <div className="p-3 border rounded-lg">
                <div className="font-playfair-display text-sm">Playfair Display - Elegant</div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-2 text-muted-foreground">Text Color Temperatures:</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="text-auto p-3 border rounded-lg">
                <div className="text-sm font-medium">Auto</div>
                <div className="text-xs text-muted-foreground">Theme-based colors</div>
              </div>
              <div className="text-warm p-3 border rounded-lg">
                <div className="text-sm font-medium">Warm</div>
                <div className="text-xs text-muted-foreground">Yellow undertones</div>
              </div>
              <div className="text-cool p-3 border rounded-lg">
                <div className="text-sm font-medium">Cool</div>
                <div className="text-xs text-muted-foreground">Blue undertones</div>
              </div>
              <div className="text-neutral p-3 border rounded-lg">
                <div className="text-sm font-medium">Neutral</div>
                <div className="text-xs text-muted-foreground">Pure grays</div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Color Mode Showcase */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Color Mode Showcase</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-medium mb-2 text-muted-foreground">Light & Dark Modes:</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="mode-auto p-4 border rounded-lg bg-card text-card-foreground shadow-sm">
                <div className="text-sm font-medium mb-2 flex items-center gap-2">
                  <span>🖥️</span> Auto Mode
                </div>
                <div className="text-xs text-muted-foreground mb-3">Follows system preference</div>
                <div className="space-y-2">
                  <div className="h-8 bg-primary rounded text-primary-foreground flex items-center justify-center text-xs font-medium">Primary</div>
                  <div className="h-8 bg-muted rounded flex items-center justify-center text-xs font-medium">Muted</div>
                  <div className="h-8 bg-accent rounded flex items-center justify-center text-xs font-medium">Accent</div>
                </div>
              </div>
              <div className="mode-light p-4 border rounded-lg bg-white text-gray-900 shadow-sm">
                <div className="text-sm font-medium mb-2 flex items-center gap-2">
                  <span>☀️</span> Light Mode
                </div>
                <div className="text-xs text-muted-foreground mb-3">Always light theme</div>
                <div className="space-y-2">
                  <div className="h-8 bg-primary rounded text-primary-foreground flex items-center justify-center text-xs font-medium">Primary</div>
                  <div className="h-8 bg-gray-100 rounded flex items-center justify-center text-xs font-medium">Muted</div>
                  <div className="h-8 bg-accent rounded flex items-center justify-center text-xs font-medium">Accent</div>
                </div>
              </div>
              <div className="mode-dark p-4 border rounded-lg bg-gray-900 text-white shadow-sm">
                <div className="text-sm font-medium mb-2 flex items-center gap-2">
                  <span>🌙</span> Dark Mode
                </div>
                <div className="text-xs text-muted-foreground mb-3">Always dark theme</div>
                <div className="space-y-2">
                  <div className="h-8 bg-primary rounded text-primary-foreground flex items-center justify-center text-xs font-medium">Primary</div>
                  <div className="h-8 bg-gray-700 rounded flex items-center justify-center text-xs font-medium">Muted</div>
                  <div className="h-8 bg-accent rounded flex items-center justify-center text-xs font-medium">Accent</div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="text-sm font-medium mb-2">Current Active Mode:</div>
            <div className="text-lg font-bold capitalize">{theme.colorMode} Mode</div>
            <div className="text-xs text-muted-foreground mt-1">
              {theme.colorMode === 'auto' && 'This mode automatically switches based on your system preference'}
              {theme.colorMode === 'light' && 'This mode keeps the interface light regardless of system preference'}
              {theme.colorMode === 'dark' && 'This mode keeps the interface dark regardless of system preference'}
            </div>
          </div>
        </div>
      </Card>

      {/* Theme Information Display */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Current Theme Configuration</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Theme Style:</span>
            <div className="font-medium capitalize">{theme.theme}</div>
          </div>
          <div>
            <span className="text-muted-foreground">Color Scheme:</span>
            <div className="font-medium capitalize">{theme.colorScheme}</div>
          </div>
          <div>
            <span className="text-muted-foreground">Primary Color:</span>
            <div className="font-medium">OKLCH Dynamic</div>
          </div>
          <div>
            <span className="text-muted-foreground">Status:</span>
            <div className="font-medium text-green-600">Active</div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Master;
