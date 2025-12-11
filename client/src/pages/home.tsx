import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import ProjectsGallery from "@/components/ProjectsGallery";
import Philosophy from "@/components/Philosophy";
import Services from "@/components/Services";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Philosophy />
      <Services />
      <ProjectsGallery projects={projects} />
    </Layout>
  );
}
