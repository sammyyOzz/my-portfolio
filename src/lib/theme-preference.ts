import type { ColorModeProviderProps } from "@chakra-ui/react";

type StorageManager = NonNullable<ColorModeProviderProps["colorModeManager"]>;

/**
 * Theme preference.
 *
 * Until a visitor picks a theme, the site follows their device setting
 * (prefers-color-scheme) and keeps following it if it changes. Once they use
 * the toggle, that choice is saved in localStorage and used on every visit.
 *
 * Chakra's own storage writes the theme on startup too, which would freeze the
 * device setting as if it were a choice. So Chakra gets a manager that only
 * reads, and the toggle saves the choice explicitly via saveThemePreference().
 */

export const THEME_STORAGE_KEY = "theme-preference";
/** Key Chakra wrote automatically in earlier versions of the site; not a real choice. */
const LEGACY_KEY = "chakra-ui-color-mode";

export type ThemeMode = "light" | "dark";

export function getSavedThemePreference(): ThemeMode | undefined {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : undefined;
  } catch {
    return undefined;
  }
}

export function saveThemePreference(mode: ThemeMode) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Storage unavailable (private mode, blocked): the choice lasts for this visit only.
  }
}

export const themeStorageManager: StorageManager = {
  type: "localStorage",
  ssr: false,
  get: (init) => getSavedThemePreference() ?? init,
  set: () => {},
};

/**
 * Runs before first paint (inlined in layout.tsx) so the right theme shows
 * immediately, with no flash. Mirrors what Chakra's ColorModeScript does.
 */
export const themeInitScript = `(function(){try{
var s=localStorage.getItem("${THEME_STORAGE_KEY}");
localStorage.removeItem("${LEGACY_KEY}");
var m=s==="light"||s==="dark"?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
var d=document.documentElement,b=document.body;
b.classList.add("chakra-ui-"+m);b.classList.remove("chakra-ui-"+(m==="dark"?"light":"dark"));
d.style.colorScheme=m;d.dataset.theme=m;
}catch(e){}})();`;
