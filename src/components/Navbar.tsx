import { motion } from 'motion/react';
import { Menu, X, Rocket, Code, Layout, MessageSquare, Terminal, Coffee } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';

  const navLinks = [
    { name: 'Projects', href: '/#projects', icon: Layout },
    { name: 'Profile', href: '/profile', icon: Coffee },
    { name: 'Services', href: '/#services', icon: Rocket },
    { name: 'Process', href: '/#process', icon: Terminal },
    { name: 'Contact', href: '/#contact', icon: MessageSquare },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 md:px-12 py-4",
      scrolled ? "bg-bg-primary/80 backdrop-blur-md border-b border-white/5 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-linear-to-br from-accent to-accent-secondary flex items-center justify-center shadow-lg shadow-accent/20 group-hover:rotate-12 transition-transform">
            <span className="text-white font-bold text-[10px] uppercase tracking-tighter">DC</span>
          </div>
          <span className="font-display text-xl font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-r from-white to-text-muted">
            DevCraft
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                {isHome ? (
                  <a 
                    href={link.href.includes('#') ? link.href.split('/')[1] : link.href} 
                    className="text-sm font-medium text-text-muted hover:text-accent transition-colors relative group"
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link 
                    to={link.href} 
                    className="text-sm font-medium text-text-muted hover:text-accent transition-colors relative group"
                  >
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <Link to="/#contact" className="btn-primary">
            Let's Talk
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-text-muted hover:text-white transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden overflow-hidden bg-bg-secondary border-b border-white/5"
      >
        <ul className="px-6 py-8 flex flex-col gap-6">
          {navLinks.map((link) => (
            <li key={link.name}>
              {isHome ? (
                <a 
                  href={link.href.includes('#') ? link.href.split('/')[1] : link.href}
                  className="flex items-center gap-4 text-lg font-medium text-text-muted hover:text-accent transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <link.icon size={20} />
                  {link.name}
                </a>
              ) : (
                <Link 
                  to={link.href}
                  className="flex items-center gap-4 text-lg font-medium text-text-muted hover:text-accent transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <link.icon size={20} />
                  {link.name}
                </Link>
              )}
            </li>
          ))}
          <li>
            <Link 
              to="/#contact"
              className="btn-primary w-full block text-center"
              onClick={() => setIsOpen(false)}
            >
              Start a Project
            </Link>
          </li>
        </ul>
      </motion.div>
    </nav>
  );
}
