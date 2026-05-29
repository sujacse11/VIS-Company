import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Rocket, Eye, Linkedin, Twitter, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="min-h-screen bg-vis-beige overflow-x-hidden">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="vis-container pt-32 lg:pt-48 pb-20 lg:pb-32">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="flex-1 space-y-8 text-center lg:text-left">
              <span className="vis-badge mx-auto lg:mx-0">
                Our Story
              </span>
              <h1 className="vis-heading-hero">
                Crafting the Future of <br />
                <span className="vis-gradient-text">Digital Innovation</span>
              </h1>
              <p className="vis-body-text max-w-xl mx-auto lg:mx-0">
                At VIS, we don't just build products; we architect digital legacies. Our boutique approach blends cutting-edge engineering with high-end aesthetic precision to deliver experiences that resonate.
              </p>
            </div>
            <div className="flex-1 relative w-full max-w-2xl lg:max-w-none">
              <div className="rounded-[2.5rem] lg:rounded-[4rem] overflow-hidden shadow-2xl transform lg:rotate-2 hover:rotate-0 transition-transform duration-700 aspect-[4/3] lg:aspect-auto">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                  alt="Team working" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-vis-gradient opacity-20 blur-3xl rounded-full"></div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="vis-container pb-20 lg:pb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Mission Card */}
            <div className="vis-card group relative overflow-hidden border-none shadow-xl shadow-vis-purple/5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-vis-gradient opacity-5 rounded-bl-full transform translate-x-8 -translate-y-8 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-500"></div>
              <div className="w-14 h-14 rounded-2xl bg-[#F3E8FF] flex items-center justify-center text-vis-purple mb-8 shadow-sm">
                <Rocket size={28} />
              </div>
              <h3 className="vis-heading-card mb-4">Our Mission</h3>
              <p className="text-vis-muted text-lg leading-relaxed">
                To empower visionaries by translating complex technological challenges into seamless, human-centric digital solutions that define new industry standards.
              </p>
            </div>

            {/* Vision Card */}
            <div className="vis-card group relative overflow-hidden border-none shadow-xl shadow-vis-orange/5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-vis-gradient opacity-5 rounded-bl-full transform translate-x-8 -translate-y-8 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-500"></div>
              <div className="w-14 h-14 rounded-2xl bg-[#FFF1E6] flex items-center justify-center text-vis-orange mb-8 shadow-sm">
                <Eye size={28} />
              </div>
              <h3 className="vis-heading-card mb-4">Our Vision</h3>
              <p className="text-vis-muted text-lg leading-relaxed">
                To be the global benchmark for boutique digital craftsmanship, where art and code converge to solve the world's most meaningful problems.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="vis-section vis-container">
          <div className="text-center mb-16 lg:mb-24 space-y-6">
            <h2 className="vis-heading-section">The Minds Behind VIS</h2>
            <p className="vis-body-text max-w-2xl mx-auto">
              A curated collective of designers, engineers, and strategists obsessed with excellence.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {[
              { name: 'Elena Vance', role: 'Founder & Design Lead', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400' },
              { name: 'Marcus Chen', role: 'CTO & Solution Architect', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400' },
              { name: 'Sarah Jenkins', role: 'Head of Innovation', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400' },
              { name: 'David Ross', role: 'Strategic Partnership', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400' }
            ].map((member) => (
              <div key={member.name} className="vis-card p-0 overflow-hidden group border-none shadow-lg hover:shadow-2xl">
                <div className="aspect-[4/5] grayscale group-hover:grayscale-0 transition-all duration-700">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-black text-vis-text tracking-tight">{member.name}</h4>
                  <p className="text-vis-purple text-[10px] font-black uppercase tracking-[0.2em] mt-1 mb-6">{member.role}</p>
                  <div className="flex space-x-4 opacity-20 group-hover:opacity-100 transition-opacity duration-500">
                    <Linkedin size={18} className="cursor-pointer hover:text-vis-purple transition-colors" />
                    <Twitter size={18} className="cursor-pointer hover:text-vis-purple transition-colors" />
                    <Github size={18} className="cursor-pointer hover:text-vis-purple transition-colors" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline Section */}
        <section className="bg-white py-24 lg:py-32 rounded-[3rem] lg:rounded-[5rem]">
          <div className="vis-container">
            <h2 className="text-4xl lg:text-6xl font-extrabold text-vis-text text-center mb-24 lg:mb-32 tracking-tight">Our Journey</h2>
            
            <div className="relative max-w-5xl mx-auto px-4">
              {/* Center Line */}
              <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-vis-beige rounded-full overflow-hidden hidden md:block">
                <div className="absolute top-0 w-full h-full vis-gradient-bg opacity-20"></div>
              </div>

              {/* Timeline Items */}
              <div className="space-y-24 lg:space-y-32">
                {[
                  { year: '2018', title: 'Founded', desc: 'VIS was born in a small garage studio with a mission to change digital aesthetics.', side: 'right' },
                  { year: '2020', title: 'First 50 Projects', desc: 'Reached our 50th project milestone, delivering excellence for Fortune 500 startups.', side: 'left' },
                  { year: '2022', title: 'Global Expansion', desc: 'Opened offices in London and Singapore to serve our international client base.', side: 'right' }
                ].map((item, idx) => (
                  <div key={item.year} className={`flex flex-col md:flex-row items-center w-full relative ${item.side === 'left' ? 'md:flex-row-reverse' : ''}`}>
                    <div className="md:w-1/2"></div>
                    {/* Dot */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full border-4 border-white vis-gradient-bg shadow-xl z-10 hidden md:block"></div>
                    {/* Content */}
                    <div className={`md:w-1/2 md:px-16 text-center ${item.side === 'left' ? 'md:text-right' : 'md:text-left'}`}>
                      <span className="text-vis-purple font-black text-sm lg:text-base tracking-widest uppercase mb-4 block">{item.year}</span>
                      <h4 className="text-2xl lg:text-4xl font-extrabold text-vis-text mb-4 tracking-tight">{item.title}</h4>
                      <p className="text-vis-muted text-lg leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="vis-section vis-container">
          <div className="vis-gradient-bg rounded-[3rem] lg:rounded-[5rem] p-12 lg:p-32 text-center text-white relative overflow-hidden shadow-2xl shadow-vis-purple/20">
            <div className="absolute top-0 left-0 w-full h-full bg-black/10"></div>
            <div className="relative z-10 space-y-10 lg:space-y-12">
              <h2 className="text-5xl lg:text-8xl font-extrabold leading-[1.05] tracking-tighter">
                Ready to Build the <span className="underline decoration-wavy decoration-white/30">Future</span>?
              </h2>
              <p className="text-white/80 max-w-2xl mx-auto text-lg lg:text-2xl leading-relaxed">
                Let's collaborate to create something that stands out in the digital noise.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 lg:gap-8 pt-6">
                <button className="px-12 py-5 bg-white text-vis-purple font-black rounded-2xl hover:scale-105 transition-transform shadow-2xl text-lg uppercase tracking-widest">
                  Let's Build Together
                </button>
                <button className="px-12 py-5 border-2 border-white/30 text-white font-black rounded-2xl hover:bg-white/10 transition-colors text-lg uppercase tracking-widest">
                  View Our Work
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

export default About;
