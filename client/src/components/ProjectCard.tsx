import { motion } from "framer-motion";
import { Link } from "wouter";
import { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-10%" }}
      className="group relative w-full"
    >
      <Link href={`/portfolio/${project.slug}`} className="block cursor-pointer">
        <div className="overflow-hidden relative aspect-[3/4] md:aspect-[4/5] bg-card w-full">
          <motion.img
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            src={project.image}
            alt={project.title}
            className="object-cover w-full h-full opacity-80 group-hover:opacity-100 transition-opacity duration-700 grayscale group-hover:grayscale-0"
          />
        </div>
        
        <div className="flex flex-col mt-6 space-y-1">
          <h3 className="text-2xl md:text-3xl font-display text-primary group-hover:underline decoration-1 underline-offset-4 transition-all duration-300">
            {project.title}
          </h3>
          <div className="flex justify-between items-center text-muted-foreground text-sm font-mono uppercase tracking-wider">
             <span>{project.role}</span>
             <span>{project.year}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
