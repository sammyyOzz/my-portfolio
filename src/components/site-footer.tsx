import { Flex, Link, Text } from "@chakra-ui/react";
import { profile } from "@/data/profile";
import Container from "./common/container";

function SiteFooter() {
  return (
    <Container as="footer" py={10} borderTop="1px solid" borderColor="border">
      <Flex justify="space-between" align="center" gap={4} wrap="wrap" fontSize="sm" color="fg.subtle">
        <Text>
          © {new Date().getFullYear()} {profile.name}
        </Text>
        <Link href="#top" fontFamily="mono" color="fg.muted" _hover={{ color: "accent" }}>
          Back to top ↑
        </Link>
      </Flex>
    </Container>
  );
}

export default SiteFooter;
