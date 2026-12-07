"use client";

import { IconButton, useColorMode } from "@chakra-ui/react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { flushSync } from "react-dom";
import MoonIcon from "@/icons/moon";
import SunIcon from "@/icons/sun";
import { getSavedThemePreference, saveThemePreference } from "@/lib/theme-preference";

type ViewTransitionDocument = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

/**
 * Switches color mode on the client with no server round trip. Colors are CSS
 * variables, so the swap itself is a single class change. The switch is
 * animated with a circular View Transition from the button, a CSS cross-fade
 * where View Transitions aren't supported, or not at all with reduced motion.
 */
function ThemeToggle() {
  const { colorMode, setColorMode } = useColorMode();
  const isDark = colorMode === "dark";

  // No saved choice yet: keep following the device setting if it changes.
  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (!getSavedThemePreference()) setColorMode(query.matches ? "dark" : "light");
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [setColorMode]);

  // A click is an explicit choice: apply it and remember it for next time.
  const toggleColorMode = () => {
    const next = isDark ? "light" : "dark";
    saveThemePreference(next);
    setColorMode(next);
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const doc = document as ViewTransitionDocument;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      toggleColorMode();
      return;
    }

    if (!doc.startViewTransition) {
      const root = document.documentElement;
      root.classList.add("theme-fade");
      toggleColorMode();
      window.setTimeout(() => root.classList.remove("theme-fade"), 260);
      return;
    }

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = doc.startViewTransition(() => {
      flushSync(() => toggleColorMode());
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 450, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  };

  return (
    <IconButton
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={handleClick}
      variant="ghost"
      rounded="full"
      size="md"
      color="fg"
      overflow="hidden"
      _hover={{ bg: "accent.soft", color: "accent" }}
      icon={
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={colorMode}
            initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ display: "inline-flex" }}
          >
            {isDark ? <SunIcon boxSize={5} /> : <MoonIcon boxSize={5} />}
          </motion.span>
        </AnimatePresence>
      }
    />
  );
}

export default ThemeToggle;
