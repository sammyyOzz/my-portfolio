import { Box, type BoxProps } from "@chakra-ui/react";

function Chip({ children, ...props }: BoxProps) {
  return (
    <Box
      as="span"
      display="inline-flex"
      alignItems="center"
      px={2.5}
      py={1}
      fontSize="xs"
      fontFamily="mono"
      rounded="md"
      border="1px solid"
      borderColor="border"
      bg="surface"
      color="fg.muted"
      whiteSpace="nowrap"
      {...props}
    >
      {children}
    </Box>
  );
}

export default Chip;
