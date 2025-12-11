import { motion } from "framer-motion";
import { Link } from "wouter";
import { Project } from "@/data/projects";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, margin: "-100px" }}
      className="group relative"
    >
      <Link href={`/portfolio/${project.slug}`} className="block space-y-4 cursor-pointer">
        <div className="overflow-hidden relative aspect-[4/3] bg-card">
          <motion.img
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            src={project.image}
            alt={project.title}
            className="object-cover w-full h-full opacity-90 group-hover:opacity-100 transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
            <div className="bg-white/10 backdrop-blur-md rounded-full p-4">
              <ArrowUpRight className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>
        
        <div className="flex justify-between items-start pt-2">
          <div>
            <h3 className="text-2xl md:text-3xl font-display text-primary group-hover:text-accent transition-colors duration-300">
              {project.title}
            </h3>
            <p className="text-muted-foreground mt-1 text-sm md:text-base font-light">
              {project.shortDescription}
            </p>
          </div>
          <span className="text-sm font-mono text-muted-foreground border border-border px-2 py-1 rounded-full">
            {project.year}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
