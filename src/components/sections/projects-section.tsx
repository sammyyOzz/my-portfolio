import { Box } from "@chakra-ui/react";
import Container from "../common/container";
import SectionHeading from "../common/section-heading";
import ListProjects from "../list-projects";

function ProjectsSection() {
  return (
    <Box as="section" id="projects" py={{ base: 20, md: 28 }}>
      <Container>
        <SectionHeading
          eyebrow="selected work"
          title="Things I've built"
          description="Three projects I'm proud of: an AI tutor I built for fun, an AI presentation platform, and a hub for the XRP Ledger."
        />
        <ListProjects />
      </Container>
    </Box>
  );
}

export default ProjectsSection;
