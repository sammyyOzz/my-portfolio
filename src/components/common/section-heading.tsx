import { Box, Heading, Text } from "@chakra-ui/react";
import Reveal from "./reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <Reveal mb={{ base: 10, md: 14 }} maxW="2xl">
      <Text fontFamily="mono" fontSize="sm" color="accent" letterSpacing="wider" mb={3}>
        {eyebrow}
      </Text>
      <Heading as="h2" fontSize={{ base: "3xl", md: "5xl" }} fontWeight="800" letterSpacing="-0.03em" lineHeight="1.1">
        {title}
      </Heading>
      {description && (
        <Box mt={4}>
          <Text color="fg.muted" fontSize={{ base: "md", md: "lg" }}>
            {description}
          </Text>
        </Box>
      )}
    </Reveal>
  );
}

export default SectionHeading;
