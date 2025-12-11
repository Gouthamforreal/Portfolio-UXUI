import { Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";

interface ProjectsGalleryProps {
  projects: Project[];
}

export default function ProjectsGallery({ projects }: ProjectsGalleryProps) {
  return (
    <section className="px-6 md:px-12 py-24 bg-background">
      <div className="flex justify-between items-end mb-16">
        <h2 className="text-4xl md:text-6xl font-display text-primary">Selected Work</h2>
        <span className="hidden md:inline-block text-muted-foreground font-mono">
          (0{projects.length})
        </span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 md:gap-y-24">
        {projects.map((project, index) => (
          <div key={project.id} className={index % 2 === 1 ? "md:mt-24" : ""}>
            <ProjectCard project={project} index={index} />
          </div>
        ))}
      </div>
    </section>
  );
}
