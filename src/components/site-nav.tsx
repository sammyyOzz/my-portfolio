"use client";

import { useEffect, useState } from "react";
import { Box, Button, Collapse, Flex, HStack, IconButton, Link, Stack, Text, useDisclosure } from "@chakra-ui/react";
import { navLinks, profile } from "@/data/profile";
import Container from "./common/container";
import ThemeToggle from "./theme-toggle";

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const sectionIds = navLinks.map((l) => l.id);

function SiteNav() {
  const active = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const { isOpen, onToggle, onClose } = useDisclosure();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Box
      as="header"
      position="sticky"
      top={0}
      zIndex={20}
      bg={scrolled || isOpen ? "nav.bg" : "transparent"}
      backdropFilter={scrolled || isOpen ? "saturate(180%) blur(14px)" : "none"}
      borderBottom="1px solid"
      borderColor={scrolled || isOpen ? "border" : "transparent"}
      transition="background-color 200ms, border-color 200ms"
    >
      <Container>
        <Flex as="nav" h="68px" align="center" justify="space-between" aria-label="Main">
          <Link href="#top" _hover={{ textDecor: "none" }} fontFamily="mono" fontWeight="700" fontSize="md">
            <Text as="span" color="accent">{"<"}</Text>
            {profile.name.split(" ")[0]}
            <Text as="span" color="accent">{" />"}</Text>
          </Link>

          <HStack spacing={1} display={{ base: "none", md: "flex" }}>
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <Link
                  key={link.id}
                  href={`#${link.id}`}
                  px={3.5}
                  py={2}
                  rounded="full"
                  fontSize="sm"
                  fontWeight="500"
                  color={isActive ? "fg" : "fg.muted"}
                  bg={isActive ? "accent.soft" : "transparent"}
                  _hover={{ color: "fg", textDecor: "none" }}
                  aria-current={isActive ? "true" : undefined}
                >
                  {link.name}
                </Link>
              );
            })}
          </HStack>

          <HStack spacing={2}>
            {profile.resumeUrl && (
              <Button
                as="a"
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                rounded="full"
                variant="outline"
                borderColor="border.strong"
                color="fg"
                display={{ base: "none", sm: "inline-flex" }}
                _hover={{ bg: "accent.soft", borderColor: "accent" }}
              >
                Resume
              </Button>
            )}
            <ThemeToggle />
            <IconButton
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              display={{ base: "inline-flex", md: "none" }}
              variant="ghost"
              rounded="full"
              color="fg"
              onClick={onToggle}
              icon={
                <Box as="span" w="18px" h="12px" pos="relative" display="block">
                  {[0, 1, 2].map((i) => (
                    <Box
                      key={i}
                      as="span"
                      pos="absolute"
                      left={0}
                      w="100%"
                      h="2px"
                      bg="currentColor"
                      rounded="full"
                      transition="transform 200ms, opacity 200ms, top 200ms"
                      top={isOpen ? "5px" : `${i * 5}px`}
                      transform={isOpen ? (i === 0 ? "rotate(45deg)" : i === 2 ? "rotate(-45deg)" : "none") : "none"}
                      opacity={isOpen && i === 1 ? 0 : 1}
                    />
                  ))}
                </Box>
              }
            />
          </HStack>
        </Flex>

        <Collapse in={isOpen} animateOpacity>
          <Stack pb={4} display={{ md: "none" }}>
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={`#${link.id}`}
                onClick={onClose}
                py={2}
                fontWeight="500"
                color={active === link.id ? "accent" : "fg"}
              >
                {link.name}
              </Link>
            ))}
            {profile.resumeUrl && (
              <Link href={profile.resumeUrl} isExternal onClick={onClose} py={2} fontWeight="500" color="fg">
                Resume ↗
              </Link>
            )}
          </Stack>
        </Collapse>
      </Container>
    </Box>
  );
}

export default SiteNav;
