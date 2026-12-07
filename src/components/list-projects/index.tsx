import { Grid } from "@chakra-ui/react";
import { projects } from "@/data/profile";
import Reveal from "../common/reveal";
import ArchivedProjects from "./archived-projects";
import ProjectCard from "./project-card";

/**
 * The first project is a full-width tile (image beside text on desktop), the
 * next two sit side by side under it. Early work lives in a collapsible
 * "time capsule" underneath.
 */
function ListProjects() {
  const [lead, ...rest] = projects;

  return (
    <>
      <Grid
        templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
        gap={{ base: 5, md: 6 }}
      >
        <Reveal gridColumn={{ md: "span 2" }} display="flex">
          <ProjectCard project={lead} large />
        </Reveal>
        {rest.map((project, i) => (
          <Reveal key={project.name} delay={0.06 * (i + 1)} display="flex">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </Grid>

      <ArchivedProjects />
    </>
  );
}

export default ListProjects;
