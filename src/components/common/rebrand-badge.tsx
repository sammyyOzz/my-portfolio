"use client";

import { Link, Tooltip } from "@chakra-ui/react";
import type { Rebrand } from "@/data/profile";

/** Small pill telling visitors a product/company has since been renamed. */
function RebrandBadge({ rebrand }: { rebrand: Rebrand }) {
  return (
    <Tooltip label={rebrand.note} hasArrow placement="top" openDelay={150}>
      <Link
        href={rebrand.url}
        isExternal
        onClick={(e) => e.stopPropagation()}
        aria-label={`${rebrand.note} Visit ${rebrand.name}`}
        display="inline-flex"
        alignItems="center"
        gap={1}
        px={2}
        py={0.5}
        rounded="full"
        fontSize="xs"
        fontWeight="600"
        fontFamily="mono"
        lineHeight="1.4"
        whiteSpace="nowrap"
        border="1px dashed"
        borderColor="accent"
        color="accent"
        bg="accent.soft"
        verticalAlign="middle"
        _hover={{ textDecor: "none", bg: "accent", color: "white" }}
      >
        ↻ now {rebrand.name} ↗
      </Link>
    </Tooltip>
  );
}

export default RebrandBadge;
