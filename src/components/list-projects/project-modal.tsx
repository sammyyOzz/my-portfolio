"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Box,
  Button,
  Flex,
  Grid,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalOverlay,
  Text,
} from "@chakra-ui/react";
import type { Project } from "@/data/profile";
import useCarousel from "@/hooks/use-carousel";
import Chip from "../common/chip";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project;
}

function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  const [mediaType, setMediaType] = useState<"video" | "image">(project.videos.length ? "video" : "image");
  const [currentImageIndex, { handleCarouselItemClick }] = useCarousel(
    project.images.length,
    isOpen && mediaType === "image"
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} size={{ base: "full", md: "6xl" }} isCentered motionPreset="slideInBottom">
      <ModalOverlay bg="blackAlpha.700" backdropFilter="blur(10px)" />
      <ModalContent bg="surface" color="fg" rounded={{ base: 0, md: "2xl" }} border="1px solid" borderColor="border" overflow="hidden">
        <ModalCloseButton rounded="full" zIndex={2} />
        <ModalBody p={{ base: 5, md: 7 }} pt={{ base: 14, md: 7 }}>
          <Grid templateColumns={{ base: "1fr", lg: "3fr 2fr" }} gap={{ base: 6, lg: 8 }}>
            <Box>
              <Box position="relative" aspectRatio={16 / 9} rounded="xl" overflow="hidden" bg="bg" border="1px solid" borderColor="border">
                {mediaType === "video" && project.videos[0] ? (
                  <video
                    src={project.videos[0]}
                    poster={project.images[0]?.src}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="none"
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                ) : (
                  // All images stay mounted (and loaded) in a stack; only opacity changes,
                  // so switching is a true crossfade with no blank frame in between.
                  project.images.map((img, i) => (
                    <Box
                      key={i}
                      position="absolute"
                      inset={0}
                      opacity={i === currentImageIndex ? 1 : 0}
                      transition="opacity 500ms ease"
                      zIndex={i === currentImageIndex ? 1 : 0}
                      aria-hidden={i !== currentImageIndex}
                    >
                      <Image
                        src={img}
                        alt={`${project.name} screenshot ${i + 1}`}
                        fill
                        loading="eager"
                        placeholder="blur"
                        sizes="(min-width: 992px) 60vw, 100vw"
                        style={{ objectFit: "cover", objectPosition: "top" }}
                      />
                    </Box>
                  ))
                )}
              </Box>

              <Grid templateColumns="repeat(auto-fill, minmax(96px, 1fr))" gap={2} mt={3}>
                {project.videos.length > 0 && (
                  <Thumb active={mediaType === "video"} onClick={() => setMediaType("video")} label="Play video">
                    {project.images[0] && <Image src={project.images[0]} alt="" fill sizes="120px" />}
                    <Flex position="absolute" inset={0} align="center" justify="center" bg="blackAlpha.500" color="white" fontSize="lg">
                      ▶
                    </Flex>
                  </Thumb>
                )}
                {project.images.map((img, i) => (
                  <Thumb
                    key={i}
                    active={mediaType === "image" && currentImageIndex === i}
                    onClick={() => {
                      setMediaType("image");
                      handleCarouselItemClick(i);
                    }}
                    label={`Show screenshot ${i + 1}`}
                  >
                    <Image src={img} alt="" fill sizes="120px" />
                  </Thumb>
                ))}
              </Grid>
            </Box>

            <Flex direction="column">
              <Text fontFamily="mono" fontSize="xs" color="accent" mb={2}>
                {project.kind}
              </Text>
              <Text as="h3" fontSize="3xl" fontWeight="800" letterSpacing="-0.03em" mb={3}>
                {project.name}
              </Text>
              <Text color="fg.muted" lineHeight="1.7">
                {project.description}
              </Text>
              {project.rebrand && (
                <Text mt={4} fontSize="sm" px={3} py={2} rounded="md" bg="accent.soft" color="fg">
                  ↻ {project.rebrand.note}
                </Text>
              )}
              {project.highlights.length > 0 && (
                <Box as="ul" mt={5} pl={0} listStyleType="none">
                  {project.highlights.map((h) => (
                    <Flex as="li" key={h} gap={2} mb={2}>
                      <Text as="span" color="accent.alt">▹</Text>
                      {h}
                    </Flex>
                  ))}
                </Box>
              )}
              <Flex mt={5} gap={2} wrap="wrap">
                {project.tech.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </Flex>
              {project.url && (
                <Button
                  as="a"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  mt={{ base: 6, lg: "auto" }}
                  size="lg"
                  rounded="full"
                  bg="fg"
                  color="bg"
                  _hover={{ bg: "accent", color: "white" }}
                >
                  {project.rebrand ? `Visit ${project.rebrand.name}` : "Visit live project"} ↗
                </Button>
              )}
            </Flex>
          </Grid>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}

function Thumb({
  active,
  onClick,
  label,
  children,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Box
      as="button"
      aria-label={label}
      onClick={onClick}
      position="relative"
      aspectRatio={16 / 10}
      rounded="md"
      overflow="hidden"
      border="2px solid"
      borderColor={active ? "accent" : "transparent"}
      opacity={active ? 1 : 0.7}
      _hover={{ opacity: 1 }}
      transition="opacity 150ms, border-color 150ms"
    >
      {children}
    </Box>
  );
}

export default ProjectModal;
