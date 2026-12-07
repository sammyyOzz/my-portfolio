"use client";

import { Box, Collapse, Flex, Grid, Link, Text, useDisclosure } from "@chakra-ui/react";
import { archivedProjects } from "@/data/profile";

function ArchivedProjects() {
  const { isOpen, onToggle } = useDisclosure();

  return (
    <Box mt={{ base: 8, md: 12 }} rounded="2xl" border="1px dashed" borderColor="border.strong" overflow="hidden">
      <Flex
        as="button"
        type="button"
        w="100%"
        direction={{ base: "column", sm: "row" }}
        align={{ base: "flex-start", sm: "center" }}
        justify="space-between"
        gap={{ base: 3, sm: 6 }}
        p={{ base: 5, md: 6 }}
        textAlign="left"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls="archived-projects"
        _hover={{ bg: "accent.soft" }}
        transition="background-color 150ms"
      >
        <Flex gap={3} align="flex-start" minW={0}>
          <Text as="span" fontSize="2xl" lineHeight="1" aria-hidden>
            🦕
          </Text>
          <Box minW={0}>
            <Text fontWeight="700" fontSize={{ base: "md", md: "lg" }}>
              Back when it all began
            </Text>
            <Text mt={1} color="fg.muted" fontSize="sm" lineHeight="1.5">
              My early client projects. Simple CRUD apps and a few colour choices I&apos;d make differently today, kept here for old times&apos; sake.
            </Text>
          </Box>
        </Flex>
        <Text
          as="span"
          flexShrink={0}
          ml={{ base: 9, sm: 0 }}
          px={3}
          py={1.5}
          rounded="full"
          border="1px solid"
          borderColor="border.strong"
          fontSize="sm"
          fontWeight="600"
          color="fg"
          whiteSpace="nowrap"
        >
          {isOpen ? "Close the time capsule ▴" : `Open the time capsule (${archivedProjects.length}) ▾`}
        </Text>
      </Flex>

      <Collapse in={isOpen} animateOpacity>
        <Grid
          id="archived-projects"
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", xl: "repeat(3, 1fr)" }}
          gap={3}
          px={{ base: 4, md: 6 }}
          py={{ base: 4, md: 6 }}
        >
          {archivedProjects.map((p) => (
            <Link
              key={p.name}
              href={p.url}
              isExternal
              display="block"
              minW={0}
              p={4}
              rounded="xl"
              bg="surface"
              border="1px solid"
              borderColor="border"
              _hover={{ textDecor: "none", borderColor: "accent" }}
              transition="border-color 150ms"
            >
              <Flex justify="space-between" gap={3} align="flex-start">
                <Text fontWeight="600" fontSize="sm" minW={0}>
                  {p.name}
                </Text>
                <Text as="span" fontSize="xs" color="fg.subtle" flexShrink={0} aria-hidden>
                  ↗
                </Text>
              </Flex>
              <Text fontFamily="mono" fontSize="xs" color="accent" mt={1}>
                {p.kind}
              </Text>
              <Text fontSize="sm" color="fg.muted" mt={2} lineHeight="1.5">
                {p.description}
              </Text>
            </Link>
          ))}
        </Grid>
      </Collapse>
    </Box>
  );
}

export default ArchivedProjects;
