import { Box, Flex, Link, Text } from "@chakra-ui/react";
import { experience } from "@/data/profile";
import Chip from "../common/chip";
import RebrandBadge from "../common/rebrand-badge";
import Container from "../common/container";
import Reveal from "../common/reveal";
import SectionHeading from "../common/section-heading";

function ExperienceSection() {
  return (
    <Box as="section" id="experience" py={{ base: 20, md: 28 }} bg="surface" borderY="1px solid" borderColor="border">
      <Container>
        <SectionHeading eyebrow="experience" title="Where I've worked" />

        <Box position="relative">
          {/* Timeline rail */}
          <Box
            position="absolute"
            left={{ base: "7px", md: "180px" }}
            top={2}
            bottom={2}
            w="2px"
            bgGradient="linear(to-b, accent, accent.alt, transparent)"
            opacity={0.5}
            aria-hidden
          />

          {experience.map((job, i) => (
            <Reveal key={`${job.company}-${job.start}`} delay={0.04 * i}>
              <Flex
                direction={{ base: "column", md: "row" }}
                gap={{ base: 1, md: 10 }}
                pb={i === experience.length - 1 ? 0 : 12}
                pl={{ base: 8, md: 0 }}
                position="relative"
              >
                {/* Date column (desktop) */}
                <Box w={{ md: "150px" }} flexShrink={0} pt={{ md: 0.5 }} textAlign={{ md: "right" }}>
                  <Text fontFamily="mono" fontSize="sm" color="fg.subtle" whiteSpace="nowrap">
                    {job.start} to {job.end}
                  </Text>
                </Box>

                {/* Node */}
                <Box
                  position="absolute"
                  left={{ base: 0, md: "173px" }}
                  top={{ base: "4px", md: "4px" }}
                  w="16px"
                  h="16px"
                  rounded="full"
                  border="3px solid"
                  borderColor={job.end === "Present" ? "accent" : "border.strong"}
                  bg="surface"
                  boxShadow={job.end === "Present" ? "0 0 0 6px var(--chakra-colors-accent-soft)" : "none"}
                  aria-hidden
                />

                <Box flex={1} pl={{ md: 6 }}>
                  <Text as="h3" fontSize="xl" fontWeight="700" letterSpacing="-0.02em">
                    {job.role}
                  </Text>
                  <Text mt={1} color="fg.muted">
                    {job.url ? (
                      <Link href={job.url} isExternal color="accent" fontWeight="600">
                        {job.company}
                      </Link>
                    ) : (
                      <Text as="span" color="accent" fontWeight="600">
                        {job.company}
                      </Text>
                    )}
                    {job.rebrand && (
                      <>
                        {" "}
                        <RebrandBadge rebrand={job.rebrand} />
                      </>
                    )}
                    <Text as="span" color="fg.subtle">
                      {"  ·  "}
                      {job.location}
                    </Text>
                  </Text>

                  <Flex direction={{ base: "column", xl: "row" }} gap={{ base: 0, xl: 12 }} align="flex-start">
                  {job.highlights.length > 0 && (
                    <Box as="ul" mt={4} pl={0} listStyleType="none" flex={1} maxW={{ xl: "4xl" }}>
                      {job.highlights.map((h) => (
                        <Flex as="li" key={h} gap={2.5} mb={2} color="fg.muted" lineHeight="1.65">
                          <Text as="span" color="accent.alt" mt="1px">▹</Text>
                          <Text as="span">{h}</Text>
                        </Flex>
                      ))}
                    </Box>
                  )}

                  <Flex mt={4} gap={2} wrap="wrap" w={{ xl: "360px" }} flexShrink={0} ml={{ xl: "auto" }}>
                    {job.tech.map((t) => (
                      <Chip key={t} bg="bg">{t}</Chip>
                    ))}
                  </Flex>
                  </Flex>
                </Box>
              </Flex>
            </Reveal>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

export default ExperienceSection;
