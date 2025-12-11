import { Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ProjectsGalleryProps {
  projects: Project[];
}

export default function ProjectsGallery({ projects }: ProjectsGalleryProps) {
  return (
    <section className="px-4 md:px-12 py-24 md:py-32 bg-background relative z-10">
      {/* Removed the header section as per request to replace 'Selected Work' with the Philosophy scroll section */}
      {/* We can keep a subtle divider or smaller label if needed, or just let the work speak for itself */}
      <div className="mb-16 md:mb-24 flex justify-between items-end px-2 border-b border-border/20 pb-8">
         <span className="text-sm font-mono uppercase tracking-widest text-muted-foreground">Featured Projects</span>
         <span className="text-sm font-mono uppercase tracking-widest text-muted-foreground">(2023 — 2024)</span>
      </div>
      
      {/* Editorial Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-24 gap-x-8">
        {projects.map((project, index) => (
          <div 
            key={project.id} 
            className={`
              ${index % 2 === 0 ? 'md:col-span-5 md:col-start-2' : 'md:col-span-5 md:col-start-8 md:mt-32'}
            `}
          >
            <ProjectCard project={project} index={index} />
          </div>
        ))}
      </div>
    </section>
  );
}
