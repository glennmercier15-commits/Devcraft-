import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MessageSquareText, Calendar, Send, Code2 } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    setTimeout(() => setFormState('success'), 2000);
  };

  return (
    <section id="contact" className="py-32 relative bg-bg-secondary overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-accent-secondary font-bold tracking-widest text-xs uppercase block mb-4"
            >
              Get in Touch
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-display font-black leading-tight mb-12"
            >
              HAVE A PROJECT <br /><span className="text-gradient">IN MIND?</span>
            </motion.h2>

            <div className="space-y-12">
               <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-accent shrink-0 group-hover:scale-110 transition-transform">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email Me</h4>
                    <p className="text-text-muted mb-4 text-sm uppercase tracking-widest font-medium group-hover:text-white transition-colors cursor-pointer">hello@devcraft.studio</p>
                    <p className="text-text-muted text-sm italic">Expect a response within 24 hours.</p>
                  </div>
               </div>

               <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-accent-secondary shrink-0 group-hover:scale-110 transition-transform">
                    <MessageSquareText size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Join the community</h4>
                    <p className="text-text-muted mb-4 text-sm uppercase tracking-widest font-medium group-hover:text-white transition-colors cursor-pointer">@devcraft_studio</p>
                    <p className="text-text-muted text-sm">Active on X/Twitter and LinkedIn.</p>
                  </div>
               </div>

               <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-accent-info shrink-0 group-hover:scale-110 transition-transform">
                    <Calendar size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Book a discovery call</h4>
                    <p className="text-text-muted mb-4 text-sm uppercase tracking-widest font-medium group-hover:text-white transition-colors cursor-pointer underline underline-offset-4 decoration-accent">Calendly link</p>
                    <p className="text-text-muted text-sm italic">Let's discuss your roadmap.</p>
                  </div>
               </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-3xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-text-muted ml-2">Full Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors placeholder:text-text-muted/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-text-muted ml-2">Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors placeholder:text-text-muted/30"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-text-muted ml-2">Project Type</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-text-muted appearance-none">
                  <option>Web Design & Development</option>
                  <option>E-commerce Store</option>
                  <option>SaaS Application</option>
                  <option>Technical Consultation</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-text-muted ml-2">How can I help?</label>
                <textarea 
                  required
                  rows={5}
                  placeholder="Tell me about your vision..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors placeholder:text-text-muted/30 resize-none"
                />
              </div>

              <button 
                type="submit" 
                disabled={formState !== 'idle'}
                className="btn-primary w-full py-5 flex items-center justify-center gap-2 group"
              >
                {formState === 'idle' && (
                  <>
                    Send Message
                    <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
                {formState === 'sending' && (
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Send size={20} />
                  </motion.div>
                )}
                {formState === 'success' && (
                  <div className="flex items-center gap-2 text-green-400">
                    Message Sent Successfully
                  </div>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Tech Stack Footer Area */}
      <footer className="mt-32 border-t border-white/5 bg-bg-secondary/50 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-24 flex flex-col md:flex-row items-center justify-between gap-8 py-16 md:py-0">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 grayscale opacity-50">
            {['NEXT.JS', 'TYPESCRIPT', 'TAILWIND', 'POSTGRES', 'VERCEL'].map(tech => (
              <span key={tech} className="font-bold text-xs tracking-tighter hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                {tech}
              </span>
            ))}
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1">Based in London, UK</p>
            <p className="text-sm text-text-muted/80">GMT +0:00 (Local Time)</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 py-12">
           <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-linear-to-br from-accent to-accent-secondary flex items-center justify-center">
                <span className="text-white font-bold text-[8px] uppercase tracking-tighter">DC</span>
              </div>
              <span className="font-display font-bold tracking-tight text-sm">DevCraft</span>
           </div>
           <p className="text-text-muted text-[10px] uppercase tracking-widest font-bold">
             © 2026 devcraft.studio — all rights reserved
           </p>
           <div className="flex items-center gap-6">
             <a href="#" className="text-text-muted hover:text-white transition-all text-[10px] font-bold uppercase tracking-widest">Privacy</a>
             <a href="#" className="text-text-muted hover:text-white transition-all text-[10px] font-bold uppercase tracking-widest">Terms</a>
           </div>
        </div>
      </footer>
    </section>
  );
}
