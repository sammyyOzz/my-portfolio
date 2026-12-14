import { Box, Button, Flex, Heading, HStack, SimpleGrid, Text } from "@chakra-ui/react";
import { profile } from "@/data/profile";
import CareerBoard from "../career-board";
import HeroBackdrop from "../hero-backdrop";
import Container from "../common/container";
import Reveal from "../common/reveal";
import StatsStrip from "../stats-strip";

function HeroSection() {
  return (
    <Box as="section" id="top" position="relative" pt={{ base: "100px", md: "124px", xl: "148px" }} pb={{ base: 16, md: 24 }}>
      <HeroBackdrop />
      <Container position="relative" zIndex={1}>
        <SimpleGrid
          columns={{ base: 1, lg: 2 }}
          spacing={{ base: 12, lg: 16 }}
          alignItems="center"
          templateColumns={{ lg: "1fr 1fr" }}
        >
          <Box minW={0}>
            {profile.openToWork && (
              <Reveal>
                <HStack
                  display="inline-flex"
                  spacing={2.5}
                  px={3}
                  py={1}
                  mb={{ base: 6, md: 8 }}
                  rounded="full"
                  border="1px solid"
                  borderColor="border"
                  fontSize="sm"
                  color="fg.muted"
                >
                  <Box position="relative" w="8px" h="8px" flexShrink={0}>
                    <Box position="absolute" inset={0} rounded="full" bg="success" sx={{ animation: "ping 1.6s cubic-bezier(0,0,0.2,1) infinite" }} />
                    <Box position="relative" w="8px" h="8px" rounded="full" bg="success" />
                  </Box>
                  <Text as="span">Open to my next move</Text>
                </HStack>
              </Reveal>
            )}

            <Reveal delay={0.05}>
              <Heading
                as="h1"
                fontSize={{ base: "2.5rem", sm: "3.5rem", xl: "4rem", "2xl": "5.25rem" }}
                fontWeight="800"
                letterSpacing="-0.045em"
                lineHeight="0.95"
              >
                Samuel
                <br />
                Oziegbe
                <Box as="span" color="accent">
                  .
                </Box>
              </Heading>
            </Reveal>

            <Reveal delay={0.1}>
              <Text mt={{ base: 5, md: 6 }} fontFamily="mono" fontSize={{ base: "md", md: "xl", "2xl": "2xl" }} color="accent" fontWeight="700" letterSpacing="-0.01em">
                {profile.title}
              </Text>
            </Reveal>

            <Reveal delay={0.15}>
              <Text mt={4} fontSize={{ base: "md", md: "xl" }} color="fg.muted" maxW="2xl" lineHeight="1.65">
                I&apos;ve been building for the web since 2018. Lately that means AI features people actually use: search over company data, assistants that cite their sources, the evaluations that show they can be trusted, and the interfaces around them.
              </Text>
              <Text mt={3} fontSize={{ base: "md", md: "lg" }} color="fg.subtle" maxW="2xl" lineHeight="1.65">
                I also built an AI chess tutor for fun, which explains the board.
              </Text>
            </Reveal>

            <Reveal delay={0.2}>
              <Flex mt={{ base: 8, md: 10 }} gap={3} wrap="wrap">
                <Button
                  as="a"
                  href="#projects"
                  size="lg"
                  rounded="full"
                  px={7}
                  bg="fg"
                  color="bg"
                  _hover={{ bg: "accent", color: "white" }}
                  flex={{ base: 1, sm: "initial" }}
                >
                  See my work
                </Button>
                <Button
                  as="a"
                  href={profile.resumeUrl || "#contact"}
                  {...(profile.resumeUrl ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  size="lg"
                  rounded="full"
                  px={7}
                  variant="outline"
                  borderColor="border.strong"
                  color="fg"
                  _hover={{ borderColor: "fg" }}
                  flex={{ base: 1, sm: "initial" }}
                >
                  {profile.resumeUrl ? "My Resumé ↗" : "Get in touch"}
                </Button>
              </Flex>
            </Reveal>
          </Box>

          <Reveal delay={0.2} y={32} minW={0}>
            <CareerBoard />
          </Reveal>
        </SimpleGrid>

        <StatsStrip />
      </Container>
    </Box>
  );
}

export default HeroSection;
