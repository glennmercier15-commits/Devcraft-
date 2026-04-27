import { motion } from 'motion/react';
import { Camera, Code2, Globe, Heart, Award, Coffee, Github, Twitter, Linkedin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function Profile() {
  const stats = [
    { label: 'Years Experience', value: '8+' },
    { label: 'Projects Completed', value: '120+' },
    { label: 'Happy Clients', value: '50+' },
    { label: 'Coffee Consumed', value: 'Infinite' },
  ];

  const images = [
    { url: 'input_file_0.png', label: 'Professional' },
    { url: 'input_file_1.png', label: 'Creator' },
    { url: 'input_file_2.png', label: 'Adventurer' },
    { url: 'input_file_3.png', label: 'Persona' },
  ];

  return (
    <div className="pt-32 pb-20 overflow-hidden">
      <SEO 
        title="Meet the Engineer"
        description="Learn more about the developer behind DevCraft Studio. 8+ years of experience in building high-performance web applications and digital strategies."
        keywords="developer profile, software engineer, full-stack developer, london developer"
      />
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 mb-8"
            >
              <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse"></span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-accent font-display">About the Maker</span>
            </motion.div>
            
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] tracking-tight mb-8">
              MEET THE <br />
              <span className="text-gradient">ENGINEER</span>
            </h1>

            <p className="text-xl text-text-muted leading-relaxed mb-10 opacity-80 max-w-xl">
              Hello! I'm a full-stack developer and digital strategist based in London. I specialize in building high-performance web applications that combine technical excellence with human-centric design.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
               <a href="#contact" className="btn-primary">Work with Me</a>
               <div className="flex items-center gap-6 ml-4">
                  {[Github, Twitter, Linkedin].map((Icon, i) => (
                    <a key={i} href="#" className="text-text-muted hover:text-white transition-colors">
                      <Icon size={24} />
                    </a>
                  ))}
               </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={i}>
                  <p className="text-2xl font-display font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              {images.map((img, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
                  className={`relative rounded-2xl overflow-hidden glass border-white/10 aspect-square ${i === 1 ? 'mt-8' : i === 2 ? '-mt-8' : ''}`}
                >
                  <img 
                    src={img.url} 
                    alt={img.label} 
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-bg-primary/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end p-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white">{img.label}</span>
                  </div>
                </motion.div>
              ))}
            </div>
            {/* Background elements */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-accent/10 rounded-full blur-[120px]" />
          </motion.div>
        </div>

        {/* Bio Sections */}
        <div className="grid md:grid-cols-3 gap-12">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="glass p-8 rounded-3xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center text-accent mb-6">
              <Code2 size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4">The Technical Side</h3>
            <p className="text-text-muted text-sm leading-relaxed">
              My journey started with a deep curiosity for how things work under the hood. Today, I'm a pragmatic architect who believes that code should be as clean as the final interface. Whether it's optimizing SQL queries or building complex Three.js scenes, I thrive on solving the "impossible" puzzles of web development.
            </p>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="glass p-8 rounded-3xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-accent-secondary/20 flex items-center justify-center text-accent-secondary mb-6">
              <Heart size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4">Values & Philosophy</h3>
            <p className="text-text-muted text-sm leading-relaxed">
              I don't just build websites; I build digital products. I believe in performance as a feature, accessibility as a right, and simplicity as a goal. My work is data-driven but intuition-led, ensuring that every pixel serves a purpose and every interaction feels natural. 
            </p>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="glass p-8 rounded-3xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-accent-info/20 flex items-center justify-center text-accent-info mb-6">
              <Globe size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4">Beyond the Screen</h3>
            <p className="text-text-muted text-sm leading-relaxed">
              When I'm not pushing pixels or refactoring modules, you'll find me exploring the latest in spatial audio, photography, and urban architecture. I'm a firm believer that great inspiration comes from stepping away from the keyboard and experiencing the physical world's design.
            </p>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-32 glass p-12 rounded-[50px] text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-accent via-accent-secondary to-accent-info" />
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">READY TO SHIP SOMETHING <br /><span className="text-gradient">EXTRAORDINARY?</span></h2>
          <Link to="/#contact" className="btn-primary inline-flex items-center gap-2">
             Start a Conversation <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
