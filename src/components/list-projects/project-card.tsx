"use client";

import Image from "next/image";
import { Box, Flex, HStack, Link, Text, useDisclosure } from "@chakra-ui/react";
import type { Project } from "@/data/profile";
import Chip from "../common/chip";
import RebrandBadge from "../common/rebrand-badge";
import ProjectModal from "./project-modal";

interface ProjectCardProps {
  project: Project;
  /** Full-width tile: image beside the text on desktop, never cropped. */
  large?: boolean;
}

function ProjectCard({ project, large = false }: ProjectCardProps) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const cover = project.images[0];

  return (
    <>
      <Flex
        direction={large ? { base: "column", lg: "row" } : "column"}
        flex={1}
        minW={0}
        role="group"
        position="relative"
        rounded="2xl"
        border="1px solid"
        borderColor={large ? "transparent" : "border"}
        bg="surface"
        overflow="hidden"
        cursor="pointer"
        onClick={onOpen}
        transition="transform 250ms cubic-bezier(0.22,1,0.36,1), box-shadow 250ms"
        _hover={{ transform: "translateY(-4px)", boxShadow: "0 24px 50px -24px rgba(79,70,229,0.45)" }}
        sx={
          large
            ? {
                background:
                  "linear-gradient(var(--chakra-colors-surface), var(--chakra-colors-surface)) padding-box, linear-gradient(120deg, #6366f1, #06b6d4) border-box",
              }
            : undefined
        }
      >
        <Box
          position="relative"
          overflow="hidden"
          borderColor="border"
          {...(large
            ? {
                // Dark backdrop matching the artwork, so the image always fits without cropping.
                bg: "#050714",
                w: { base: "100%", lg: "58%" },
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                borderBottomWidth: { base: "1px", lg: 0 },
                borderRightWidth: { base: 0, lg: "1px" },
              }
            : { aspectRatio: 16 / 9, borderBottomWidth: "1px" })}
        >
          {cover &&
            (large ? (
              <Image
                src={cover}
                alt={`${project.name} screenshot`}
                placeholder="blur"
                priority
                sizes="(min-width: 992px) 58vw, 100vw"
                style={{ width: "100%", height: "auto", objectFit: "contain" }}
                className="project-cover"
              />
            ) : (
              <Image
                src={cover}
                alt={`${project.name} screenshot`}
                fill
                placeholder="blur"
                sizes="(min-width: 768px) 50vw, 100vw"
                style={{ objectFit: "cover", objectPosition: project.coverPosition ?? "top" }}
                className="project-cover"
              />
            ))}
          {project.videos.length > 0 && (
            <Box position="absolute" bottom={3} left={3} px={2.5} py={1} rounded="full" bg="rgba(0,0,0,0.65)" color="white" fontSize="xs" fontWeight="600">
              ▶ Video demo
            </Box>
          )}
        </Box>

        <Flex direction="column" flex={1} minW={0} justify="center" p={{ base: 5, md: large ? 8 : 6 }}>
          <Text fontFamily="mono" fontSize="xs" color="accent" mb={2}>
            {project.kind}
          </Text>
          <Flex align="center" gap={2.5} wrap="wrap" mb={2}>
            <Text as="h3" fontSize={large ? { base: "2xl", md: "3xl" } : "xl"} fontWeight="700" letterSpacing="-0.02em">
              {project.name}
            </Text>
            {project.rebrand && <RebrandBadge rebrand={project.rebrand} />}
          </Flex>
          <Text color="fg.muted" fontSize={large ? "md" : "sm"} lineHeight="1.6" maxW={large ? "3xl" : undefined}>
            {project.description}
          </Text>

          {project.highlights.length > 0 && (
            <Box as="ul" mt={4} pl={0} listStyleType="none" fontSize="sm">
              {project.highlights.map((h) => (
                <Flex as="li" key={h} gap={2} mb={1.5} color="fg">
                  <Text as="span" color="accent.alt">▹</Text>
                  {h}
                </Flex>
              ))}
            </Box>
          )}

          <Flex mt={5} gap={2} wrap="wrap">
            {project.tech.slice(0, large ? 9 : 5).map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </Flex>

          <HStack pt={5} spacing={5} fontSize="sm" fontWeight="600" wrap="wrap">
            {project.url && (
              <Link href={project.url} isExternal color="fg" _hover={{ color: "accent" }} onClick={(e) => e.stopPropagation()}>
                {project.rebrand ? `Visit ${project.rebrand.name}` : "Live site"} ↗
              </Link>
            )}
            {project.repoUrl && (
              <Link href={project.repoUrl} isExternal color="fg" _hover={{ color: "accent" }} onClick={(e) => e.stopPropagation()}>
                Source code ↗
              </Link>
            )}
            {project.articleUrl && (
              <Link href={project.articleUrl} isExternal color="fg" _hover={{ color: "accent" }} onClick={(e) => e.stopPropagation()}>
                Read the write-up ↗
              </Link>
            )}
            <Text
              as="button"
              color="fg.muted"
              _hover={{ color: "accent" }}
              onClick={(e) => {
                e.stopPropagation();
                onOpen();
              }}
            >
              Gallery →
            </Text>
          </HStack>
        </Flex>
      </Flex>

      <ProjectModal isOpen={isOpen} onClose={onClose} project={project} />
    </>
  );
}

export default ProjectCard;
