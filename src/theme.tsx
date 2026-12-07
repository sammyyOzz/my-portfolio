import { extendTheme, type ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
  // Follow the device setting until the visitor picks a theme (see lib/theme-preference.ts).
  initialColorMode: "system",
  useSystemColorMode: false,
  // We animate the switch ourselves (see theme-toggle.tsx).
  disableTransitionOnChange: true,
};

/**
 * Every color used by the app is a semantic token, i.e. a CSS variable with a
 * light and a dark value. Switching color mode only flips a class on <body>,
 * so no component has to re-render to pick up the new palette.
 */
export const theme = extendTheme({
  config,
  fonts: {
    heading: "var(--font-sans), system-ui, sans-serif",
    body: "var(--font-sans), system-ui, sans-serif",
    mono: "var(--font-mono), ui-monospace, monospace",
  },
  semanticTokens: {
    colors: {
      bg: { default: "#f6f6fb", _dark: "#07070d" },
      surface: { default: "#ffffff", _dark: "#0f0f1a" },
      "surface.hover": { default: "#f1f1f8", _dark: "#151526" },
      border: { default: "rgba(15, 15, 40, 0.10)", _dark: "rgba(255, 255, 255, 0.08)" },
      "border.strong": { default: "rgba(15, 15, 40, 0.18)", _dark: "rgba(255, 255, 255, 0.16)" },
      fg: { default: "#0b0b14", _dark: "#ededf5" },
      "fg.muted": { default: "#55556a", _dark: "#9b9bb2" },
      "fg.subtle": { default: "#8a8aa0", _dark: "#6b6b85" },
      accent: { default: "#4f46e5", _dark: "#8b8cf8" },
      "accent.alt": { default: "#0891b2", _dark: "#22d3ee" },
      "accent.soft": { default: "rgba(79, 70, 229, 0.08)", _dark: "rgba(139, 140, 248, 0.12)" },
      "nav.bg": { default: "rgba(246, 246, 251, 0.72)", _dark: "rgba(7, 7, 13, 0.6)" },
      success: { default: "#059669", _dark: "#34d399" },
    },
  },
  styles: {
    global: {
      "html, body": { bg: "bg", color: "fg" },
      "::selection": { bg: "accent", color: "white" },
    },
  },
});
