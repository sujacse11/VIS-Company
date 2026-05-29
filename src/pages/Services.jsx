import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';
import { 
  Zap, 
  Palette, 
  Shield, 
  Monitor, 
  Smartphone, 
  Layers, 
  TrendingUp,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Monitor,
      title: 'Web Development',
      description: 'Next-generation web applications built for speed, accessibility, and search engine dominance.',
      features: ['Headless Architectures', 'E-commerce Engines', 'Progressive Web Apps'],
      colorClass: 'bg-[#F3E8FF] text-vis-purple',
      linkColorClass: 'text-vis-purple border-vis-purple'
    },
    {
      icon: Smartphone,
      title: 'App Development',
      description: 'Native and cross-platform mobile experiences that users love to touch and interact with every day.',
      features: ['iOS & Android Native', 'React Native Experts', 'Backend Integration'],
      colorClass: 'bg-[#FFF1E6] text-vis-orange',
      linkColorClass: 'text-vis-orange border-vis-orange'
    },
    {
      icon: Layers,
      title: 'UI/UX Design',
      description: 'User-centric design systems that balance aesthetic brilliance with seamless functional clarity.',
      features: ['Prototyping & Wireframing', 'Visual Brand Identity', 'Usability Auditing'],
      colorClass: 'bg-[#FFEBEE] text-[#F43F5E]',
      linkColorClass: 'text-[#F43F5E] border-[#F43F5E]'
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing',
      description: 'Data-driven growth strategies that convert passive observers into loyal brand advocates.',
      features: ['SEO Optimization', 'Paid Media Strategy', 'Content Lifecycle'],
      colorClass: 'bg-[#ECFDF5] text-[#10B981]',
      linkColorClass: 'text-[#10B981] border-[#10B981]'
    }
  ];

  return (
    <div className="min-h-screen bg-vis-beige overflow-x-hidden">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="vis-container pt-32 lg:pt-48 pb-20 lg:pb-32">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="flex-1 space-y-8 text-center lg:text-left">
              <span className="vis-badge mx-auto lg:mx-0">
                Capabilities
              </span>
              <h1 className="vis-heading-hero">
                Precision Digital <br />
                <span className="vis-gradient-text">Engineering.</span>
              </h1>
              <p className="vis-body-text max-w-xl mx-auto lg:mx-0">
                We don't just build websites; we craft high-performance digital ecosystems. Our boutique approach merges technical mastery with atmospheric design to elevate your brand's digital presence.
              </p>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                <div className="flex items-center gap-2 bg-white/50 px-4 py-2 rounded-full border border-gray-100 shadow-sm">
                  <Zap size={16} className="text-vis-purple" />
                  <span className="text-xs font-black uppercase tracking-widest text-vis-text">Fast Performance</span>
                </div>
                <div className="flex items-center gap-2 bg-white/50 px-4 py-2 rounded-full border border-gray-100 shadow-sm">
                  <Palette size={16} className="text-vis-orange" />
                  <span className="text-xs font-black uppercase tracking-widest text-vis-text">Custom Design</span>
                </div>
                <div className="flex items-center gap-2 bg-white/50 px-4 py-2 rounded-full border border-gray-100 shadow-sm">
                  <Shield size={16} className="text-red-500" />
                  <span className="text-xs font-black uppercase tracking-widest text-vis-text">Scalable Infrastructure</span>
                </div>
              </div>
            </div>
            
            <div className="flex-1 relative w-full max-w-2xl lg:max-w-none">
              <div className="rounded-[3rem] lg:rounded-[4rem] overflow-hidden shadow-2xl bg-vis-gradient p-1">
                <div className="bg-vis-beige rounded-[2.9rem] lg:rounded-[3.9rem] overflow-hidden aspect-[4/3] lg:aspect-auto">
                  <img 
                    src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800" 
                    alt="Digital Engineering" 
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-vis-gradient opacity-10 blur-3xl rounded-full -z-10"></div>
            </div>
          </div>
        </section>

        {/* Expertise Section */}
        <section className="vis-container pb-20 lg:pb-32">
          <div className="bg-white/40 rounded-[3rem] lg:rounded-[5rem] p-10 lg:p-24 border border-white/50">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 lg:mb-24 gap-8">
              <div className="space-y-4 max-w-2xl">
                <h2 className="vis-heading-section">Our Core Expertise</h2>
                <p className="vis-body-text">
                  Strategic solutions tailored to your unique business challenges, delivered with creative flair and technical precision.
                </p>
              </div>
              <div className="flex gap-4">
                <button className="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center text-vis-muted hover:border-vis-purple hover:text-vis-purple transition-all bg-white shadow-sm hover:shadow-md">
                  <ArrowLeft size={24} />
                </button>
                <button className="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center text-vis-muted hover:border-vis-purple hover:text-vis-purple transition-all bg-white shadow-sm hover:shadow-md">
                  <ArrowRight size={24} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => (
                <ServiceCard key={index} {...service} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="vis-section vis-container">
          <div className="vis-gradient-bg rounded-[3rem] lg:rounded-[5rem] p-12 lg:p-24 text-white relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24 shadow-2xl shadow-vis-purple/20">
            <div className="absolute top-0 left-0 w-full h-full bg-black/5"></div>
            <div className="relative z-10 max-w-3xl space-y-8 text-center lg:text-left">
              <h2 className="text-4xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight">
                Ready to launch your project?
              </h2>
              <p className="text-white/80 text-lg lg:text-2xl leading-relaxed">
                Our team is standing by to help you translate your vision into a market-leading digital product.
              </p>
            </div>
            <div className="relative z-10 flex flex-col sm:flex-row gap-6 shrink-0">
              <button className="px-12 py-5 bg-white text-vis-purple font-black rounded-2xl hover:scale-105 transition-transform shadow-2xl text-lg uppercase tracking-widest">
                Get Started
              </button>
              <button className="px-12 py-5 border-2 border-white/30 text-white font-black rounded-2xl hover:bg-white/10 transition-colors text-lg uppercase tracking-widest">
                Schedule Call
              </button>
            </div>
            
            {/* Subtle background text decoration */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 opacity-10 pointer-events-none hidden xl:block">
              <span className="text-[20rem] font-black uppercase tracking-tighter select-none">VIS</span>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
