import { motion } from 'motion/react';
import { Cpu, Layout, Globe, Smartphone, Gauge, ShieldCheck } from 'lucide-react';

const SERVICES = [
  {
    title: 'Custom Web Apps',
    description: 'High-performance SaaS platforms and internal tools built with Next.js and Node.js.',
    icon: Cpu,
    color: 'text-accent'
  },
  {
    title: 'UI/UX Design',
    description: 'Modern, clean, and intuitive interfaces focused on conversion and user satisfaction.',
    icon: Layout,
    color: 'text-accent-secondary'
  },
  {
    title: 'E-commerce',
    description: 'Bespoke online stores with seamless payment integration and powerful inventory management.',
    icon: Globe,
    color: 'text-accent-info'
  },
  {
    title: 'Mobile First',
    description: 'PWA and responsive designs that provide native-app feel across all mobile devices.',
    icon: Smartphone,
    color: 'text-green-400'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-accent font-bold tracking-widest text-xs uppercase block mb-4"
          >
            My Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-black leading-tight"
          >
            SOLUTIONS FOR <br /><span className="text-gradient">MODERN BRANDS</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-3xl group hover:border-accent/30 transition-all hover:-translate-y-2"
            >
              <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${service.color}`}>
                <service.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-text-muted leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 glass p-8 md:p-12 rounded-[40px] flex flex-col md:flex-row items-center justify-between gap-8 border-dashed"
        >
          <div className="flex items-center gap-6">
             <div className="w-16 h-16 rounded-full bg-linear-to-r from-accent to-accent-secondary flex items-center justify-center text-white shrink-0 shadow-lg shadow-accent/20">
               <Gauge size={32} />
             </div>
             <div>
               <h4 className="text-2xl font-bold mb-1 tracking-tight">Need extreme performance?</h4>
               <p className="text-text-muted">I specialize in Web Vitals optimization and ultra-fast page loads.</p>
             </div>
          </div>
          <button className="btn-primary whitespace-nowrap">Audit My Site</button>
        </motion.div>
      </div>
    </section>
  );
}
