"use client";

import { useEffect, useRef, useState } from "react";
import { Box, SimpleGrid, Text } from "@chakra-ui/react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { stats } from "@/data/profile";
import Reveal from "./common/reveal";

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduceMotion, to]);

  return <span ref={ref}>{value}</span>;
}

function StatsStrip() {
  return (
    <SimpleGrid
      columns={{ base: 2, md: 4 }}
      mt={{ base: 16, md: 24 }}
      border="1px solid"
      borderColor="border"
      rounded="2xl"
      bg="surface"
      overflow="hidden"
    >
      {stats.map((stat, i) => (
        <Reveal
          key={stat.label}
          delay={i * 0.06}
          p={{ base: 5, md: 7 }}
          borderColor="border"
          borderRightWidth={{ base: i % 2 === 0 ? "1px" : 0, md: i < stats.length - 1 ? "1px" : 0 }}
          borderBottomWidth={{ base: i < 2 ? "1px" : 0, md: 0 }}
        >
          <Box fontSize={{ base: "3xl", md: "4xl" }} fontWeight="800" letterSpacing="-0.03em" color="fg" lineHeight="1">
            {"prefix" in stat && stat.prefix}
            <CountUp to={stat.value} />
            {stat.suffix}
          </Box>
          <Text mt={2} fontSize="sm" color="fg.muted" lineHeight="1.4">
            {stat.label}
          </Text>
        </Reveal>
      ))}
    </SimpleGrid>
  );
}

export default StatsStrip;
