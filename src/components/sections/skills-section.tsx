import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import { skillGroups } from "@/data/profile";
import Chip from "../common/chip";
import Container from "../common/container";
import Reveal from "../common/reveal";
import SectionHeading from "../common/section-heading";

function SkillsSection() {
  return (
    <Box as="section" id="skills" py={{ base: 20, md: 28 }}>
      <Container>
        <SectionHeading
          eyebrow="toolbox"
          title="Skills & stack"
          description="Full-stack depth with a focus on production AI: retrieval, agents, evaluation and observability."
        />
        <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }} gap={5}>
          {skillGroups.map((group, i) => (
            <Reveal
              key={group.name}
              delay={i * 0.05}
              gridColumn={group.featured ? { md: "span 2", lg: "span 4" } : undefined}
            >
              <Box
                h="100%"
                p={{ base: 5, md: 6 }}
                rounded="2xl"
                border="1px solid"
                borderColor={group.featured ? "transparent" : "border"}
                bg={group.featured ? "accent.soft" : "surface"}
                position="relative"
                overflow="hidden"
                sx={
                  group.featured
                    ? {
                        background:
                          "linear-gradient(var(--chakra-colors-surface), var(--chakra-colors-surface)) padding-box, linear-gradient(120deg, #6366f1, #06b6d4) border-box",
                      }
                    : undefined
                }
              >
                <Flex align="center" justify="space-between" mb={4}>
                  <Text fontWeight="700" fontSize={group.featured ? "xl" : "md"}>
                    {group.name}
                  </Text>
                  {group.featured && (
                    <Text fontFamily="mono" fontSize="xs" color="accent">
                      primary focus
                    </Text>
                  )}
                </Flex>
                <Flex gap={2} wrap="wrap">
                  {group.items.map((item) => (
                    <Chip
                      key={item}
                      fontSize={group.featured ? "sm" : "xs"}
                      px={group.featured ? 3 : 2.5}
                      py={group.featured ? 1.5 : 1}
                      bg="bg"
                      color={group.featured ? "fg" : "fg.muted"}
                      transition="border-color 150ms, color 150ms"
                      _hover={{ borderColor: "accent", color: "accent" }}
                    >
                      {item}
                    </Chip>
                  ))}
                </Flex>
              </Box>
            </Reveal>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default SkillsSection;
