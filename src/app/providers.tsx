"use client";

import { CacheProvider } from "@chakra-ui/next-js";
import { ChakraProvider } from "@chakra-ui/react";
import { MotionConfig } from "framer-motion";
import { theme } from "@/theme";
import { themeStorageManager } from "@/lib/theme-preference";

function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CacheProvider>
      <ChakraProvider theme={theme} colorModeManager={themeStorageManager}>
        {/* Honour the OS "reduce motion" setting for every framer-motion animation. */}
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </ChakraProvider>
    </CacheProvider>
  );
}

export default Providers;
