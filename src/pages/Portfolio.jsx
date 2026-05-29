import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion, AnimatePresence } from 'framer-motion';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Web', 'Mobile', 'UI/UX', 'Branding'];

  const projects = [
    {
      id: 1,
      title: 'Digital Fluidity',
      category: 'Web',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800',
      size: 'large-landscape'
    },
    {
      id: 2,
      title: 'Interface Design',
      category: 'Mobile',
      image: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&q=80&w=400',
      size: 'portrait'
    },
    {
      id: 3,
      title: 'Branding Mockup',
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=400',
      size: 'square'
    },
    {
      id: 4,
      title: 'Web Platform',
      category: 'Web',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
      size: 'landscape'
    },
    {
      id: 5,
      title: 'Tech Abstract I',
      category: 'UI/UX',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
      size: 'landscape'
    },
    {
      id: 6,
      title: 'Tech Abstract II',
      category: 'UI/UX',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
      size: 'landscape'
    }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="min-h-screen bg-vis-beige overflow-x-hidden">
      <Navbar />

      <main className="vis-container pt-32 lg:pt-48 pb-20 lg:pb-32">
        {/* Hero Section */}
        <div className="max-w-4xl mb-16 lg:mb-24 space-y-8 text-center lg:text-left">
          <h1 className="vis-heading-hero">
            Selected <span className="vis-gradient-text">Works</span>
          </h1>
          <p className="vis-body-text max-w-2xl mx-auto lg:mx-0">
            A curation of digital experiences that blend atmospheric depth with boutique precision.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-3 lg:gap-4 mb-16 lg:mb-24 bg-white/50 p-2 rounded-2xl lg:rounded-full w-fit mx-auto lg:mx-0 border border-white/50 shadow-sm">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 lg:px-8 py-2.5 lg:py-3 rounded-xl lg:rounded-full text-[10px] lg:text-xs font-black uppercase tracking-widest transition-all ${
                activeFilter === category 
                  ? 'bg-vis-purple text-white shadow-lg shadow-vis-purple/20' 
                  : 'text-vis-muted hover:text-vis-purple'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className={`group relative overflow-hidden rounded-[2.5rem] lg:rounded-[3.5rem] bg-white shadow-sm hover:shadow-2xl transition-all duration-700 border-none ${
                  project.size === 'large-landscape' ? 'lg:col-span-2' : ''
                } ${project.size === 'portrait' ? 'lg:row-span-2' : ''}`}
              >
                <div className={`relative overflow-hidden ${
                  project.size === 'portrait' ? 'aspect-[3/4]' : 'aspect-video'
                }`}>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-vis-purple/90 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 lg:p-12 text-white">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] mb-4 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
                      {project.category}
                    </span>
                    <h3 className="text-2xl lg:text-4xl font-extrabold transform translate-y-8 group-hover:translate-y-0 transition-transform duration-700 delay-100 tracking-tight">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA Section */}
        <section className="mt-32 lg:mt-48">
          <div className="vis-card bg-white/40 border-none p-12 lg:p-32 text-center rounded-[3rem] lg:rounded-[5rem] relative overflow-hidden shadow-2xl shadow-vis-purple/5">
            <div className="absolute top-0 right-0 w-96 h-96 bg-vis-purple/5 blur-[100px] rounded-full -mr-48 -mt-48"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-vis-orange/5 blur-[100px] rounded-full -ml-48 -mb-48"></div>
            
            <div className="relative z-10 space-y-12 max-w-4xl mx-auto">
              <h2 className="text-5xl lg:text-8xl font-extrabold text-vis-text leading-[1.05] tracking-tighter">
                Let's Build Your <br />
                <span className="text-vis-orange italic">Next Story.</span>
              </h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 lg:gap-8 pt-6">
                <button className="vis-btn-primary px-12 py-5 shadow-2xl shadow-vis-purple/20 text-lg uppercase tracking-widest font-black">
                  Start a Project
                </button>
                <button className="px-12 py-5 rounded-2xl border-2 border-gray-100 font-black text-vis-text hover:bg-vis-text hover:text-white transition-all text-lg uppercase tracking-widest bg-white/50">
                  Our Services
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
