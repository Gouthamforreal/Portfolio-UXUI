import { useRoute } from "wouter";
import Layout from "@/components/Layout";
import { projects } from "@/data/projects";
import NotFound from "./not-found";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "wouter";

export default function ProjectPage() {
  const [match, params] = useRoute("/portfolio/:slug");
  
  if (!match) return <NotFound />;

  const project = projects.find(p => p.slug === params.slug);
  
  if (!project) return <NotFound />;

  return (
    <Layout>
      <article className="min-h-screen pb-24">
        {/* Header Image */}
        <div className="h-[60vh] md:h-[80vh] w-full relative overflow-hidden">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          
          <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
            <Link href="/" className="inline-flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-primary mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Work
            </Link>
            <motion.h1 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl md:text-8xl font-display text-primary"
            >
              {project.title}
            </motion.h1>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 md:px-12 mt-12 md:mt-24 grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Sidebar Info */}
          <div className="md:col-span-4 space-y-12">
            <div>
              <h3 className="text-sm font-mono uppercase text-muted-foreground mb-4">Role</h3>
              <p className="text-xl text-primary">{project.role}</p>
            </div>
            <div>
              <h3 className="text-sm font-mono uppercase text-muted-foreground mb-4">Year</h3>
              <p className="text-xl text-primary">{project.year}</p>
            </div>
            <div>
              <h3 className="text-sm font-mono uppercase text-muted-foreground mb-4">Tools</h3>
              <div className="flex flex-wrap gap-2">
                {project.tools.map(tool => (
                  <span key={tool} className="px-3 py-1 border border-border rounded-full text-sm text-muted-foreground">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            {project.link && (
              <a 
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium hover:bg-accent transition-colors"
              >
                Visit Live Site <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Main Description */}
          <div className="md:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8 max-w-2xl"
            >
              <h2 className="text-2xl md:text-4xl font-display leading-tight text-primary">
                {project.shortDescription}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {project.fullDescription}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Gallery */}
        <div className="mt-24 px-6 md:px-12 space-y-8 md:space-y-12">
          {project.gallery.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="w-full aspect-video bg-card overflow-hidden"
            >
              <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>
      </article>
    </Layout>
  );
}
