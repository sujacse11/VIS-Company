import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Services', path: '/services' },
    { name: 'Ready Solutions', path: '/ready-solutions' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
        isScrolled 
          ? 'bg-vis-beige/80 backdrop-blur-xl shadow-sm py-4 border-b border-white/20' 
          : 'bg-transparent py-6 lg:py-8'
      }`}
    >
      {/* Scroll Progress Bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-vis-purple origin-left z-[101]"
        style={{ scaleX }}
      />
      
      <div className="vis-container flex items-center justify-between">
        {/* Logo */}
        <Link 
          to="/" 
          onClick={() => setIsOpen(false)}
          className="text-2xl font-black text-vis-purple tracking-tighter hover:opacity-80 transition-opacity relative z-[110]"
        >
          VIS
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-[11px] font-black transition-all hover:text-vis-purple relative py-1 uppercase tracking-[0.2em] ${
                isActive(link.path) ? 'text-vis-purple' : 'text-vis-muted'
              }`}
            >
              {link.name}
              {isActive(link.path) && (
                <motion.span 
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-vis-purple rounded-full" 
                />
              )}
            </Link>
          ))}
        </div>

        {/* Get Estimate Button */}
        <div className="hidden lg:block">
          <Link to="/get-estimate">
            <button className="vis-btn-primary text-[10px] px-6 py-2.5 uppercase tracking-widest font-black group">
              Get Estimate
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden relative z-[110]">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-vis-text p-2 hover:bg-vis-purple/10 rounded-xl transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="lg:hidden fixed inset-0 bg-vis-beige z-[100] flex flex-col pt-32"
          >
            <div className="vis-container flex flex-col space-y-4">
              {navLinks.map((link, idx) => (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.05 }}
                  key={link.name}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`text-4xl font-black py-2 block transition-colors ${
                      isActive(link.path) ? 'text-vis-purple' : 'text-vis-text'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + navLinks.length * 0.05 }}
                className="pt-8"
              >
                <Link to="/get-estimate" onClick={() => setIsOpen(false)}>
                  <button className="vis-btn-primary w-full py-5 text-xl uppercase tracking-[0.2em] font-black">
                    Get Estimate
                  </button>
                </Link>
              </motion.div>
            </div>
            
            {/* Background decorative element for mobile menu */}
            <div className="absolute bottom-0 right-0 w-full h-1/2 bg-vis-gradient opacity-10 blur-[120px] pointer-events-none rounded-full translate-y-1/2"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
