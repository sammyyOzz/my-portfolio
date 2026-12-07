import { Box, type BoxProps } from "@chakra-ui/react";

/**
 * Fills the viewport (with responsive gutters) up to Full HD,
 * then stays centred at 1920px on larger screens.
 */
function Container(props: BoxProps) {
  return <Box w="100%" maxW="1920px" mx="auto" px={{ base: 5, md: 8, lg: 12, xl: 16, "2xl": 24 }} {...props} />;
}

export default Container;
