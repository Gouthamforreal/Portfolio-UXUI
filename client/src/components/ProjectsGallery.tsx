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
      <div className="flex justify-between items-end mb-16 md:mb-32 px-2">
        <h2 className="text-4xl md:text-7xl font-display text-primary uppercase tracking-tighter">Selected Work</h2>
        <span className="hidden md:inline-block text-muted-foreground font-mono text-sm">
          (2023 — 2024)
        </span>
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
