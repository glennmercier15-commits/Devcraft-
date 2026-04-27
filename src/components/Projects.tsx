import { motion } from 'motion/react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import LazyImage from './LazyImage';

export default function Projects() {
  return (
    <section id="projects" className="py-32 relative bg-bg-secondary/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-accent font-bold tracking-widest text-xs uppercase block mb-4"
            >
              Selected Work
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-display font-black leading-tight"
            >
              FEATURED <br /><span className="text-gradient">PROJECTS</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:max-w-sm"
          >
            <p className="text-text-muted text-lg">
              A collection of digital products I've built from ground zero. Each project focuses on solving specific user problems with elegant code.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 bg-card">
                <Link to={`/project/${project.id}`} className="block w-full h-full cursor-pointer">
                  <LazyImage 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-bg-primary via-transparent to-transparent opacity-60 pointer-events-none" />
                  
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-accent/10">
                     <div className="bg-white text-black px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                       Learn More <ArrowRight size={14} />
                     </div>
                  </div>
                </Link>
                
                <div className="absolute top-4 right-4 flex gap-2 z-20">
                   <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full glass hover:bg-accent/20 transition-colors">
                     <Github size={18} />
                   </a>
                   <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full glass hover:bg-accent/20 transition-colors">
                     <ExternalLink size={18} />
                   </a>
                </div>
              </div>

              <div className="flex gap-2 flex-wrap mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-white/5 border border-white/10 rounded text-text-muted hover:text-accent transition-colors">
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">{project.title}</h3>
              <p className="text-text-muted leading-relaxed line-clamp-2">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 flex justify-center"
        >
          <button className="btn-outline flex items-center gap-2 group">
            View Archive
            <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function ArrowUpRight(props: any) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M7 7h10v10"/><path d="M7 17 17 7"/>
    </svg>
  );
}
