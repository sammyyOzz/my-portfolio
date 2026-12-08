import Image from "next/image";
import { Box, Button, Flex, Heading, HStack, IconButton, Text } from "@chakra-ui/react";
import me from "@/assets/images/me.jpeg";
import { profile } from "@/data/profile";
import GithubIcon from "@/icons/github";
import LinkedInIcon from "@/icons/linked-in";
import StackOverflowIcon from "@/icons/stack-overflow";
import XIcon from "@/icons/x";
import Container from "../common/container";
import Reveal from "../common/reveal";

const socials = [
  { Icon: LinkedInIcon, href: profile.socials.linkedin, label: "LinkedIn" },
  { Icon: GithubIcon, href: profile.socials.github, label: "GitHub" },
  { Icon: XIcon, href: profile.socials.x, label: "X (Twitter)" },
  { Icon: StackOverflowIcon, href: profile.socials.stackoverflow, label: "Stack Overflow" },
];

function ContactMeSection() {
  return (
    <Box as="section" id="contact" py={{ base: 20, md: 28 }}>
      <Container>
        <Reveal>
          <Box
            position="relative"
            overflow="hidden"
            rounded="3xl"
            p={{ base: 8, md: 14 }}
            border="1px solid"
            borderColor="border"
            bg="surface"
            textAlign="center"
          >
            <Box
              position="absolute"
              inset={0}
              bgGradient="radial(circle at 50% 0%, accent.soft, transparent 70%)"
              pointerEvents="none"
              aria-hidden
            />
            <Box position="relative">
              <Box mx="auto" w="88px" h="88px" rounded="full" overflow="hidden" mb={6} border="3px solid" borderColor="accent" boxShadow="0 0 0 6px var(--chakra-colors-accent-soft)">
                <Image src={me} alt={`Photo of ${profile.name}`} width={88} height={88} placeholder="blur" />
              </Box>
              <Text fontFamily="mono" fontSize="sm" color="accent" mb={3}>
                your move
              </Text>
              <Heading as="h2" fontSize={{ base: "3xl", md: "5xl" }} fontWeight="800" letterSpacing="-0.03em" lineHeight="1.1">
                Let&apos;s build something useful together.
              </Heading>
              <Text mt={5} color="fg.muted" fontSize={{ base: "md", md: "lg" }} maxW="xl" mx="auto">
                Hiring for a full-stack or AI role, or building something that needs both? I&apos;d love to hear about it.
              </Text>

              <Flex mt={9} gap={3} justify="center" wrap="wrap">
                <Button
                  as="a"
                  href={`mailto:${profile.email}`}
                  size="lg"
                  rounded="full"
                  bg="fg"
                  color="bg"
                  _hover={{ bg: "accent", color: "white" }}
                  maxW="100%"
                  px={{ base: 6, md: 8 }}
                >
                  <Text as="span" display={{ base: "inline", sm: "none" }}>Email me</Text>
                  <Text as="span" display={{ base: "none", sm: "inline" }}>{profile.email}</Text>
                </Button>
                {profile.resumeUrl && (
                  <Button
                    as="a"
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="lg"
                    rounded="full"
                    px={8}
                    variant="outline"
                    borderColor="border.strong"
                    color="fg"
                    _hover={{ bg: "accent.soft", borderColor: "accent" }}
                  >
                    My Resumé ↗
                  </Button>
                )}
              </Flex>

              <HStack mt={8} spacing={2} justify="center">
                {socials.map(({ Icon, href, label }) => (
                  <IconButton
                    key={label}
                    as="a"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    variant="ghost"
                    rounded="full"
                    color="fg.muted"
                    _hover={{ color: "accent", bg: "accent.soft" }}
                    icon={<Icon boxSize={5} />}
                  />
                ))}
              </HStack>
            </Box>
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
}

export default ContactMeSection;
