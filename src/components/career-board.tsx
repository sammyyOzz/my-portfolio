"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Box, Flex, HStack, IconButton, Link, Text } from "@chakra-ui/react";
import { useReducedMotion } from "framer-motion";
import { careerGame, startingPosition, type Ply } from "@/data/career-game";

const FILES = "abcdefgh";
// Filled glyphs for both sides (coloured via CSS); U+FE0E keeps iOS from drawing emoji.
const GLYPH: Record<string, string> = { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };

type FlatPly = Ply & { step: number };

const plies: FlatPly[] = careerGame.flatMap((m, step) => [
  { ...m.white, step },
  ...(m.black ? [{ ...m.black, step }] : []),
]);

/** Ply count at which each career step is fully played. */
const stepEnds = careerGame.map((_, s) => plies.reduce((n, p, i) => (p.step === s ? i + 1 : n), 0));

function toXY(square: string) {
  return { col: FILES.indexOf(square[0]), row: 8 - Number(square[1]) };
}

/** Replays the first `ply` moves and returns piece id -> square. */
function positionAt(ply: number) {
  const pos = new Map<string, string>(); // id -> square
  const at = new Map<string, string>(); // square -> id
  Object.keys(startingPosition).forEach((sq) => {
    pos.set(sq, sq);
    at.set(sq, sq);
  });
  const move = (from: string, to: string) => {
    const id = at.get(from);
    if (!id) return;
    const captured = at.get(to);
    if (captured) pos.delete(captured);
    at.delete(from);
    at.set(to, id);
    pos.set(id, to);
  };
  plies.slice(0, ply).forEach((p) => {
    move(p.from, p.to);
    if (p.also) move(p.also.from, p.also.to);
  });
  return pos;
}

function CareerBoard() {
  const reduceMotion = useReducedMotion();
  const [ply, setPly] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [onScreen, setOnScreen] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  // Reduced motion: show the finished game, no autoplay.
  useEffect(() => {
    if (reduceMotion) {
      setPlaying(false);
      setPly(plies.length);
    }
  }, [reduceMotion]);

  // Only animate while the board is on screen and the tab is visible.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let intersecting = true;
    const update = () => setOnScreen(intersecting && !document.hidden);
    const io = new IntersectionObserver(
      ([e]) => {
        intersecting = e.isIntersecting;
        update();
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (!playing || !onScreen) return;
    const atEnd = ply >= plies.length;
    const stepDone = stepEnds.includes(ply);
    const delay = atEnd ? 9000 : ply === 0 ? 1400 : stepDone ? 4200 : 900;
    const t = window.setTimeout(() => setPly((p) => (p >= plies.length ? 0 : p + 1)), delay);
    return () => window.clearTimeout(t);
  }, [ply, playing, onScreen]);

  const pieces = useMemo(() => positionAt(ply), [ply]);
  const last = ply > 0 ? plies[ply - 1] : undefined;
  const step = last ? last.step : -1;
  const current = step >= 0 ? careerGame[step] : undefined;
  const finished = ply >= plies.length;

  const goTo = useCallback((p: number) => {
    setPlaying(false);
    setPly(p);
  }, []);
  const next = () => goTo(stepEnds.find((e) => e > ply) ?? plies.length);
  const prev = () => goTo([...stepEnds].reverse().find((e) => e < ply) ?? 0);

  return (
    <Box ref={rootRef} w="100%" maxW={{ base: "440px", lg: "460px", xl: "520px", "2xl": "580px" }} mx="auto">
      {/* Board */}
      <Box
        position="relative"
        w="100%"
        aspectRatio={1}
        rounded="xl"
        overflow="hidden"
        boxShadow="0 30px 60px -28px rgba(30, 27, 75, 0.55)"
        border="1px solid"
        borderColor="border"
        sx={{ containerType: "inline-size" }}
        aria-hidden
      >
        <Box display="grid" gridTemplateColumns="repeat(8, 1fr)" w="100%" h="100%">
          {Array.from({ length: 64 }, (_, i) => {
            const row = Math.floor(i / 8);
            const col = i % 8;
            const square = `${FILES[col]}${8 - row}`;
            const dark = (row + col) % 2 === 1;
            const highlighted = last && (square === last.from || square === last.to);
            return (
              <Box key={square} position="relative" bg={dark ? "#8784c4" : "#e6e4f4"}>
                {highlighted && <Box position="absolute" inset={0} bg="rgba(250, 204, 21, 0.45)" />}
                {col === 0 && (
                  <Text position="absolute" top="2px" left="3px" fontSize="2.4cqw" fontWeight="700" color={dark ? "#e6e4f4" : "#8784c4"} lineHeight="1">
                    {8 - row}
                  </Text>
                )}
                {row === 7 && (
                  <Text position="absolute" bottom="1px" right="3px" fontSize="2.4cqw" fontWeight="700" color={dark ? "#e6e4f4" : "#8784c4"} lineHeight="1">
                    {FILES[col]}
                  </Text>
                )}
              </Box>
            );
          })}
        </Box>

        {Array.from(pieces.entries()).map(([id, square]) => {
          const type = startingPosition[id];
          const white = type === type.toUpperCase();
          const { col, row } = toXY(square);
          return (
            <Box
              key={id}
              position="absolute"
              w="12.5%"
              h="12.5%"
              left={`${col * 12.5}%`}
              top={`${row * 12.5}%`}
              display="flex"
              alignItems="center"
              justifyContent="center"
              fontSize="9.4cqw"
              lineHeight="1"
              fontFamily='"DejaVu Sans", "Segoe UI Symbol", "Noto Sans Symbols 2", "Apple Symbols", serif'
              color={white ? "#fdfdff" : "#16161f"}
              textShadow={
                white
                  ? "0 0 1px #16161f, 1px 0 0 #16161f, -1px 0 0 #16161f, 0 1px 0 #16161f, 0 -1px 0 #16161f, 0 3px 6px rgba(0,0,0,0.3)"
                  : "0 0 1px rgba(255,255,255,0.4), 0 3px 6px rgba(0,0,0,0.3)"
              }
              transition={reduceMotion ? "none" : "left 450ms cubic-bezier(0.22,1,0.36,1), top 450ms cubic-bezier(0.22,1,0.36,1)"}
              zIndex={last && (last.to === square || last.also?.to === square) ? 2 : 1}
              userSelect="none"
            >
              {GLYPH[type.toLowerCase()]}
              {"︎"}
            </Box>
          );
        })}
      </Box>

      {/* Tutor commentary */}
      <Box
        mt={4}
        p={4}
        rounded="xl"
        bg="surface"
        border="1px solid"
        borderColor="border"
        minH={{ base: "150px", sm: "128px" }}
      >
        <Flex justify="space-between" align="center" mb={2} gap={3}>
          <Text fontFamily="mono" fontSize="xs" color="accent.alt">
            tutor ›{" "}
            <Text as="span" color="fg.subtle">
              {current ? current.san : "my career, as a chess opening"}
            </Text>
          </Text>
          <HStack spacing={1}>
            <ControlButton label="Previous move" onClick={prev} isDisabled={ply === 0}>
              ‹
            </ControlButton>
            <ControlButton label={playing ? "Pause" : "Play"} onClick={() => (finished && !playing ? (setPly(0), setPlaying(true)) : setPlaying((p) => !p))}>
              {playing ? "❚❚" : "▶"}
            </ControlButton>
            <ControlButton label="Next move" onClick={next} isDisabled={finished}>
              ›
            </ControlButton>
          </HStack>
        </Flex>

        {current ? (
          <Text fontSize="sm" color="fg.muted" lineHeight="1.6">
            <Text as="span" color="fg" fontWeight="700">
              {current.year}, {current.title}.{" "}
            </Text>
            {current.note}
            {finished && (
              <>
                {" "}
                <Link href="#contact" color="accent" fontWeight="600">
                  Black to move. That&apos;s you.
                </Link>
              </>
            )}
          </Text>
        ) : (
          <Text fontSize="sm" color="fg.muted" lineHeight="1.6">
            I play white. Every move is a step in my career, explained the way my AI chess tutor explains a game.
          </Text>
        )}
      </Box>

      {/* Year rail */}
      <Flex mt={3} justify="space-between" gap={1}>
        {careerGame.map((m, s) => {
          const active = s === step;
          const played = s <= step;
          return (
            <Box
              key={m.year}
              as="button"
              type="button"
              flex={1}
              onClick={() => goTo(stepEnds[s])}
              aria-label={`Jump to ${m.year}, ${m.title}`}
              textAlign="left"
              pt={2}
              borderTop="2px solid"
              borderColor={played ? "accent" : "border"}
              transition="border-color 300ms"
            >
              <Text fontFamily="mono" fontSize="xs" fontWeight={active ? "700" : "500"} color={active ? "fg" : "fg.subtle"}>
                {m.year}
              </Text>
              <Text fontSize="2xs" color={active ? "fg.muted" : "fg.subtle"} noOfLines={1} display={{ base: "none", sm: "block" }}>
                {m.title}
              </Text>
            </Box>
          );
        })}
      </Flex>
    </Box>
  );
}

function ControlButton({
  label,
  onClick,
  isDisabled,
  children,
}: {
  label: string;
  onClick: () => void;
  isDisabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <IconButton
      aria-label={label}
      title={label}
      onClick={onClick}
      isDisabled={isDisabled}
      size="xs"
      variant="ghost"
      rounded="md"
      color="fg.muted"
      fontSize="sm"
      minW="28px"
      h="28px"
      _hover={{ bg: "accent.soft", color: "accent" }}
      icon={<span>{children}</span>}
    />
  );
}

export default CareerBoard;
