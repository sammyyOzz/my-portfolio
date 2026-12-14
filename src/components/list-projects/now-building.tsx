import { Box, Flex, Text } from "@chakra-ui/react";
import { nowBuilding } from "@/data/profile";
import Chip from "../common/chip";

/** A slim note about the side project I'm exploring right now. */
function NowBuilding() {
  return (
    <Flex
      mt={{ base: 8, md: 12 }}
      direction={{ base: "column", md: "row" }}
      align={{ base: "flex-start", md: "center" }}
      gap={{ base: 3, md: 8 }}
      p={{ base: 5, md: 6 }}
      rounded="2xl"
      border="1px solid"
      borderColor="border"
      bg="surface"
      position="relative"
      overflow="hidden"
      _before={{
        content: '""',
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        w: "3px",
        bgGradient: "linear(to-b, #6366f1, #06b6d4)",
      }}
    >
      <Flex align="center" gap={2.5} flexShrink={0}>
        <Box position="relative" w="8px" h="8px" flexShrink={0}>
          <Box position="absolute" inset={0} rounded="full" bg="accent.alt" sx={{ animation: "ping 1.6s cubic-bezier(0,0,0.2,1) infinite" }} />
          <Box position="relative" w="8px" h="8px" rounded="full" bg="accent.alt" />
        </Box>
        <Text fontFamily="mono" fontSize="xs" color="accent.alt" textTransform="lowercase" whiteSpace="nowrap">
          on the workbench
        </Text>
      </Flex>

      <Box minW={0}>
        <Text fontWeight="700" fontSize={{ base: "md", md: "lg" }} letterSpacing="-0.01em">
          {nowBuilding.name}
          <Text as="span" color="fg.subtle" fontWeight="500">
            : {nowBuilding.subtitle}
          </Text>
        </Text>
        <Text mt={1} color="fg.muted" fontSize="sm" lineHeight="1.6">
          {nowBuilding.description}
        </Text>
        <Flex mt={3} gap={2} wrap="wrap">
          {nowBuilding.tech.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </Flex>
      </Box>
    </Flex>
  );
}

export default NowBuilding;
