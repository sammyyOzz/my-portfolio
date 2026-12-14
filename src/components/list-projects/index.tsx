import { Grid } from "@chakra-ui/react";
import { projects } from "@/data/profile";
import Reveal from "../common/reveal";
import ArchivedProjects from "./archived-projects";
import NowBuilding from "./now-building";
import ProjectCard from "./project-card";

/**
 * Projects marked `large` are full-width tiles (image beside text on desktop);
 * the rest sit side by side. Then a note on what I'm building now, and early
 * work in a collapsible "time capsule".
 */
function ListProjects() {

  return (
    <>
      <Grid
        templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
        gap={{ base: 5, md: 6 }}
      >
        {projects.map((project, i) => (
          <Reveal
            key={project.name}
            delay={project.large ? 0 : 0.06 * i}
            gridColumn={project.large ? { md: "span 2" } : undefined}
            display="flex"
          >
            <ProjectCard project={project} large={project.large} />
          </Reveal>
        ))}
      </Grid>

      <NowBuilding />
      <ArchivedProjects />
    </>
  );
}

export default ListProjects;
