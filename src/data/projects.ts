import { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'nexaflow-ai',
    title: 'NexaFlow AI',
    description: 'A cutting-edge SaaS platform for AI workflow orchestration and monitoring.',
    fullDescription: 'NexaFlow AI is an enterprise-grade platform designed to streamline and monitor complex artificial intelligence workflows. It provides a visual interface for connecting different AI models, managing data pipelines, and observing performance metrics in real-time.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Node.js'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200',
    link: '#',
    github: '#',
    features: [
      'Visual workflow builder with drag-and-drop support',
      'Real-time monitoring of model GPU/CPU usage',
      'Integrated logging and debugging for multi-step agents',
      'Secure API gateway for external model consumption'
    ],
    role: 'Lead Full-Stack Developer - Architected the core internal engine and designed the dashboard UI.',
    technologies: [
      { name: 'React 18' },
      { name: 'Node.js & Express' },
      { name: 'Tailwind CSS' },
      { name: 'PostgreSQL' }
    ]
  },
  {
    id: 'archivisit-3d',
    title: 'ArchiVisit 3D',
    description: 'Immersive architecture visualization platform with photorealistic room concepts.',
    fullDescription: 'ArchiVisit 3D bridges the gap between architectural plans and realistic visual experiences. It allows architects to upload CAD models and instantly generate 3D walkthroughs that clients can experience in their browser without any external plugins.',
    tags: ['Next.js', 'Three.js', 'Spline', 'Framer Motion'],
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=1200',
    link: '#',
    github: '#',
    features: [
      'High-fidelity 3D rendering in the browser using WebGL',
      'Interactive material switching (floors, walls, lighting)',
      'Automated light-mapping for realistic shadows',
      'Collaborative walkthrough mode for client reviews'
    ],
    role: 'Frontend Engineer - Specialized in Three.js integration and optimizing 3D assets for web performance.',
    technologies: [
      { name: 'Next.js' },
      { name: 'Three.js' },
      { name: 'Spline' },
      { name: 'Framer Motion' }
    ]
  },
  {
    id: 'pulse-analytics',
    title: 'Pulse Analytics',
    description: 'Real-time social media sentiment tracking with beautiful data visualization.',
    fullDescription: 'Pulse Analytics provides businesses with deep insights into their social media presence. By analyzing thousands of mentions per second, it provides a real-time "heartbeat" of customer sentiment, identifying trends and potential PR issues before they escalate.',
    tags: ['Next.js', 'D3.js', 'Python', 'Redis'],
    image: 'https://images.unsplash.com/photo-1551288049-bbdac8a28a1e?auto=format&fit=crop&q=80&w=1200',
    link: '#',
    github: '#',
    features: [
      'Real-time sentiment heatmap based on geographical data',
      'Customizable D3.js dashboard for KPI tracking',
      'Automated email alerts for unusual sentiment spikes',
      'Historical trend analysis with predictive modeling'
    ],
    role: 'Software Engineer - Focused on the data visualization layer and real-time data streaming logic.',
    technologies: [
      { name: 'Next.js' },
      { name: 'D3.js' },
      { name: 'Python (FastAPI)' },
      { name: 'Redis Streams' }
    ]
  }
];
