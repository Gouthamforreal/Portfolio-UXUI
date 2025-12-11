import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import ProjectsGallery from "@/components/ProjectsGallery";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <Layout>
      <Hero />
      <ProjectsGallery projects={projects} />
    </Layout>
  );
}
