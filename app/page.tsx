import { personal } from "@/data/personal";
import { experiences } from "@/data/experiences";
import { projects } from "@/data/projects";
import Hero from "@/components/sections/Hero";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero info={personal} />
      <Experience experiences={experiences} />
      <Projects projects={projects} />
      <Contact info={personal} />
    </main>
  );
}
