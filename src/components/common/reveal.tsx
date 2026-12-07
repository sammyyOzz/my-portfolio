"use client";

import type { BoxProps } from "@chakra-ui/react";
import { MotionBox } from "@/components/ui/motion-elements";

type RevealProps = Omit<BoxProps, "transition"> & { delay?: number; y?: number };

/** Fades and lifts its children in the first time they scroll into view. */
function Reveal({ delay = 0, y = 24, children, ...props }: RevealProps) {
  return (
    <MotionBox
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      // @ts-expect-error framer-motion transition prop vs Chakra's string transition
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </MotionBox>
  );
}

export default Reveal;
