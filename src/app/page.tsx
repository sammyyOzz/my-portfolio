import { Box } from "@chakra-ui/react";
import ContactMeSection from "@/components/sections/contact-me-section";
import ExperienceSection from "@/components/sections/experience-section";
import HeroSection from "@/components/sections/hero-section";
import ProjectsSection from "@/components/sections/projects-section";
import SkillsSection from "@/components/sections/skills-section";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";

function Home() {
  return (
    <>
      <SiteNav />
      <Box as="main">
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactMeSection />
      </Box>
      <SiteFooter />
    </>
  );
}

export default Home;
