import { motion } from 'motion/react';
import { ArrowUpRight, Github, Twitter, Linkedin, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-6 md:px-12 pt-20 overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] bg-accent-secondary/10 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20"
            >
              <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-accent font-display">Available for hire</span>
            </motion.div>
            
            <h1 className="text-6xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight">
              Building <span className="text-gradient">Digital</span> Experiences.
            </h1>
            
            <p className="text-lg text-text-muted max-w-lg leading-relaxed">
              Independent web developer specializing in high-performance React applications and bespoke UI/UX design. I turn complex ideas into refined code.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a href="#projects" className="px-8 py-4 bg-white text-black rounded-xl font-bold text-sm shadow-xl hover:scale-105 transition-transform active:scale-95">
                View Portfolio
              </a>
              <a href="#services" className="btn-secondary">
                Technical Stack
              </a>
            </div>

            <div className="flex items-center gap-6 pt-4">
              {[
                { icon: Github, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Linkedin, href: "#" },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  className="text-text-muted hover:text-white transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                >
                  <social.icon size={22} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="hidden lg:block relative"
          >
             {/* Abstract Code Card */}
             <div className="glass rounded-2xl p-8 relative z-20 shadow-2xl">
                <div className="flex items-center gap-2 mb-8">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  <div className="ml-4 text-[10px] font-mono text-text-muted">src/components/Hero.tsx</div>
                </div>
                <div className="font-mono text-sm space-y-3">
                  <div className="flex gap-6"><span className="text-white/20 select-none">01</span><span className="text-accent-secondary">const</span> <span className="text-accent-info">Project</span> = () =&gt; {"{"}</div>
                  <div className="flex gap-6"><span className="text-white/20 select-none">02</span>&nbsp;&nbsp;<span className="text-accent-secondary">return</span> (</div>
                  <div className="flex gap-6"><span className="text-white/20 select-none">03</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-accent">&lt;Section&gt;</span></div>
                  <div className="flex gap-6"><span className="text-white/20 select-none">04</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-accent">&lt;Title&gt;</span>Innovation<span className="text-accent">&lt;/Title&gt;</span></div>
                  <div className="flex gap-6"><span className="text-white/20 select-none">05</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-accent">&lt;/Section&gt;</span></div>
                  <div className="flex gap-6"><span className="text-white/20 select-none">06</span>&nbsp;&nbsp;);</div>
                  <div className="flex gap-6"><span className="text-white/20 select-none">07</span>{"}"}</div>
                </div>
                <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Status: Live</div>
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full bg-accent border-2 border-bg-secondary flex items-center justify-center text-[8px] font-bold">R</div>
                    <div className="w-6 h-6 rounded-full bg-accent-secondary border-2 border-bg-secondary flex items-center justify-center text-[8px] font-bold">T</div>
                    <div className="w-6 h-6 rounded-full bg-accent-info border-2 border-bg-secondary flex items-center justify-center text-[8px] font-bold">V</div>
                  </div>
                </div>
             </div>
             
             {/* Decorative stacked layers */}
             <div className="absolute -top-6 -right-6 w-full h-full bg-accent/20 rounded-2xl -rotate-3 z-10" />
             <div className="absolute -bottom-6 -left-6 w-full h-full bg-accent-secondary/10 rounded-2xl rotate-2 z-0" />
          </motion.div>
        </div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-muted flex flex-col items-center gap-2 cursor-pointer"
      >
        <span className="text-[10px] uppercase tracking-widest font-bold">Scroll</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}
