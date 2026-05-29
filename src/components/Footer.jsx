import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Github, Instagram, ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 rounded-t-[3rem] lg:rounded-t-[5rem] mt-24 border-t border-gray-50 shadow-[0_-20px_50px_-20px_rgba(0,0,0,0.05)] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-vis-purple/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      
      <div className="vis-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24 mb-24">
          {/* Brand Column */}
          <div className="space-y-8">
            <Link to="/" className="text-3xl font-black text-vis-text tracking-tighter flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl vis-gradient-bg flex items-center justify-center text-white text-xl">V</div>
              <span>VIS</span>
            </Link>
            <p className="text-vis-muted text-lg leading-relaxed max-w-xs">
              Architecting the next generation of digital excellence through boutique craftsmanship and technical mastery.
            </p>
            <div className="flex space-x-5">
              {[Linkedin, Twitter, Github, Instagram].map((Icon, idx) => (
                <a key={idx} href="#" className="w-12 h-12 rounded-xl bg-vis-beige flex items-center justify-center text-vis-muted hover:bg-vis-purple hover:text-white transition-all duration-300 shadow-sm hover:shadow-md">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-vis-text">Exploration</h4>
            <ul className="space-y-5">
              {[
                { name: 'Home', path: '/' },
                { name: 'Services', path: '/services' },
                { name: 'Portfolio', path: '/portfolio' },
                { name: 'About Us', path: '/about' },
                { name: 'Luminous Journal', path: '/blog' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-vis-muted hover:text-vis-purple transition-colors font-bold text-lg flex items-center group">
                    <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Links */}
          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-vis-text">Connection</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-vis-muted">
                <div className="w-10 h-10 rounded-xl bg-vis-beige flex items-center justify-center text-vis-purple shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest mb-1">Email Us</p>
                  <a href="mailto:hello@vis-digital.com" className="font-bold text-vis-text hover:text-vis-purple transition-colors text-lg">hello@vis.digital</a>
                </div>
              </li>
              <li className="flex items-start gap-4 text-vis-muted">
                <div className="w-10 h-10 rounded-xl bg-vis-beige flex items-center justify-center text-vis-purple shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest mb-1">Call Us</p>
                  <p className="font-bold text-vis-text text-lg">+1 (555) 234-5678</p>
                </div>
              </li>
              <li className="flex items-start gap-4 text-vis-muted">
                <div className="w-10 h-10 rounded-xl bg-vis-beige flex items-center justify-center text-vis-purple shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest mb-1">Visit Us</p>
                  <p className="font-bold text-vis-text text-lg">San Francisco, CA</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-vis-text">Luminous Insights</h4>
            <p className="text-vis-muted text-base leading-relaxed">
              Subscribe to get our monthly curated insights on design and tech.
            </p>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="email@example.com" 
                className="w-full bg-vis-beige border border-transparent rounded-2xl py-5 px-6 focus:outline-none focus:ring-2 focus:ring-vis-purple/20 transition-all font-bold"
              />
              <button className="absolute right-2 top-2 w-12 h-12 rounded-xl vis-gradient-bg text-white flex items-center justify-center hover:scale-105 transition-transform shadow-lg shadow-vis-purple/20">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-vis-muted text-xs font-black uppercase tracking-widest flex items-center gap-2">
            <span>© 2024 VIS Digital Studio</span>
            <span className="w-1 h-1 bg-vis-purple rounded-full"></span>
            <span>All Rights Reserved</span>
          </div>
          <div className="flex gap-10">
            <a href="#" className="text-vis-muted hover:text-vis-purple transition-colors text-[10px] font-black uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-vis-muted hover:text-vis-purple transition-colors text-[10px] font-black uppercase tracking-widest">Terms of Service</a>
            <a href="#" className="text-vis-muted hover:text-vis-purple transition-colors text-[10px] font-black uppercase tracking-widest">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
