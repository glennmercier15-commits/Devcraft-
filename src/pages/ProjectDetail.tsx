import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink, Github, ChevronRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { useEffect } from 'react';
import LazyImage from '../components/LazyImage';
import SEO from '../components/SEO';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = PROJECTS.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-4xl font-display font-bold mb-4">Project Not Found</h2>
        <p className="text-text-muted mb-8">The project you are looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn-primary flex items-center gap-2">
          <ArrowLeft size={18} />
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6">
      <SEO 
        title={project.title}
        description={project.description}
        keywords={project.tags.join(', ')}
        image={project.image}
      />
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-text-muted text-xs font-bold uppercase tracking-widest mb-12">
          <Link to="/" className="hover:text-accent transition-colors">Home</Link>
          <ChevronRight size={14} className="opacity-50" />
          <Link to="/#projects" className="hover:text-accent transition-colors">Projects</Link>
          <ChevronRight size={14} className="opacity-50" />
          <span className="text-white">{project.title}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 leading-[1.1]">
              {project.title.split(' ')[0]} <br />
              <span className="text-gradient">{project.title.split(' ').slice(1).join(' ')}</span>
            </h1>

            <div className="flex flex-wrap gap-3 mb-8">
              {project.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-text-muted">
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-xl text-text-muted leading-relaxed mb-12 opacity-80">
              {project.fullDescription}
            </p>

            <div className="flex flex-wrap gap-4 mb-16">
              <a href={project.link} className="btn-primary flex items-center gap-2">
                Live Demo <ExternalLink size={18} />
              </a>
              <a href={project.github} className="btn-outline flex items-center gap-2">
                View Source <Github size={18} />
              </a>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <CheckCircle2 size={24} className="text-accent" />
                  Key Features
                </h3>
                <ul className="grid sm:grid-cols-2 gap-4">
                  {project.features.map((feature, i) => (
                    <li key={i} className="glass p-4 rounded-xl text-sm text-text-muted border-white/5">
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass p-8 rounded-3xl border-white/5">
                <h3 className="text-xl font-bold mb-4">My Role</h3>
                <p className="text-text-muted leading-relaxed text-sm">
                  {project.role}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="glass rounded-3xl overflow-hidden border-white/10 shadow-2xl relative aspect-[4/3] lg:aspect-square">
              <LazyImage 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-bg-primary/80 via-transparent to-transparent pointer-events-none" />
            </div>

            <div className="glass p-8 rounded-3xl border-white/5">
              <h3 className="text-xl font-bold mb-6">Tech Stack</h3>
              <div className="grid grid-cols-2 gap-4">
                {project.technologies.map((tech, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                       <span className="text-accent font-bold text-[10px]">{tech.name[0]}</span>
                    </div>
                    <span className="text-sm font-medium">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between p-8 glass rounded-3xl border-accent/20 bg-accent/5">
                <div>
                  <h4 className="font-bold mb-1">Found a bug?</h4>
                  <p className="text-xs text-text-muted">Feel free to open an issue.</p>
                </div>
                <Github size={24} className="text-text-muted hover:text-white cursor-pointer transition-colors" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
