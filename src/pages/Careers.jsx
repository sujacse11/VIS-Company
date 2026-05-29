import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { 
  Rocket, 
  Users, 
  Heart, 
  Award, 
  Stethoscope, 
  GraduationCap, 
  MapPin, 
  Coffee,
  Home,
  Zap,
  TrendingUp,
  Briefcase,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BenefitCard = ({ icon: Icon, title, description, colorClass }) => (
  <div className="vis-card flex flex-col group border-none shadow-lg hover:shadow-2xl">
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-8 shadow-sm ${colorClass}`}>
      <Icon size={24} />
    </div>
    <h3 className="vis-heading-card mb-4">{title}</h3>
    <p className="text-vis-muted text-base leading-relaxed">{description}</p>
  </div>
);

const PositionItem = ({ title, location, type, category, icon: Icon }) => (
  <div className="bg-white rounded-[2rem] lg:rounded-[3rem] p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm hover:shadow-xl transition-all duration-500 group border border-gray-50/50">
    <div className="flex flex-col md:flex-row items-center gap-8 w-full md:w-auto">
      <div className="w-16 h-16 rounded-full bg-vis-beige flex items-center justify-center text-vis-purple group-hover:bg-vis-purple group-hover:text-white transition-all duration-500 shadow-sm">
        <Icon size={28} />
      </div>
      <div className="space-y-2 text-center md:text-left">
        <h4 className="text-2xl font-extrabold text-vis-text tracking-tight">{title}</h4>
        <div className="flex flex-wrap justify-center md:justify-start gap-6 text-[10px] font-black text-vis-muted uppercase tracking-[0.2em]">
          <span className="flex items-center gap-2"><MapPin size={14} className="text-vis-purple" /> {location}</span>
          <span className="flex items-center gap-2"><Briefcase size={14} className="text-vis-purple" /> {type}</span>
        </div>
      </div>
    </div>
    <button className="vis-btn-primary px-10 py-4 text-sm shrink-0 w-full md:w-auto group">
      Apply Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
    </button>
  </div>
);

const Careers = () => {
  const [activeCategory, setActiveCategory] = useState('All Roles');

  const categories = ['All Roles', 'Design', 'Engineering'];

  const positions = [
    { title: 'Senior Product Designer', location: 'London / Remote', type: 'Full-time', category: 'Design', icon: Award },
    { title: 'Full Stack Engineer (React/Node)', location: 'Singapore / Remote', type: 'Full-time', category: 'Engineering', icon: Zap },
    { title: 'Digital Strategist', location: 'Remote', type: 'Full-time', category: 'Design', icon: TrendingUp }
  ];

  const filteredPositions = activeCategory === 'All Roles' 
    ? positions 
    : positions.filter(pos => pos.category === activeCategory);

  return (
    <div className="min-h-screen bg-vis-beige overflow-x-hidden">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="vis-container pt-32 lg:pt-48 pb-20 lg:pb-32">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="flex-1 space-y-8 text-center lg:text-left">
              <span className="vis-badge mx-auto lg:mx-0">
                Join the Collective
              </span>
              <h1 className="vis-heading-hero">
                Join the <span className="vis-gradient-text">Future</span> of Digital Innovation
              </h1>
              <p className="vis-body-text max-w-xl mx-auto lg:mx-0">
                We're a collective of makers, thinkers, and explorers building the next generation of digital experiences. Your talent belongs here.
              </p>
              <button className="vis-btn-primary px-12 py-5 text-lg shadow-2xl shadow-vis-purple/20 font-black uppercase tracking-widest group">
                View Open Roles <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="flex-1 relative w-full max-w-2xl lg:max-w-none">
              <div className="rounded-[3rem] lg:rounded-[4rem] overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-auto">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" 
                  alt="Team collaboration" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-vis-gradient opacity-10 blur-3xl rounded-full -z-10"></div>
            </div>
          </div>
        </section>

        {/* Why Work With Us */}
        <section className="vis-container pb-20 lg:pb-32 text-center">
          <div className="max-w-4xl mx-auto mb-16 lg:mb-24 space-y-6">
            <h2 className="vis-heading-section">Why Work With Us</h2>
            <p className="vis-body-text">
              We've built an environment where talent thrives and boundaries are meant to be pushed.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 text-left">
            <BenefitCard 
              icon={Rocket} 
              title="Fast-Paced Impact" 
              description="See your work live in weeks, not years. We ship daily and value immediate real-world feedback."
              colorClass="bg-[#F3E8FF] text-vis-purple"
            />
            <BenefitCard 
              icon={Users} 
              title="Radical Inclusion" 
              description="Your perspective matters. We cultivate a space where diverse voices drive our creative engine."
              colorClass="bg-[#FFF1E6] text-vis-orange"
            />
            <BenefitCard 
              icon={Heart} 
              title="Holistic Wellness" 
              description="Unlimited PTO, comprehensive healthcare, and dedicated mental health days to keep you at your best."
              colorClass="bg-[#FFEBEE] text-red-500"
            />
            <BenefitCard 
              icon={Award} 
              title="Expert Mentorship" 
              description="Learn from industry leaders through 1:1 coaching and our internal academy program."
              colorClass="bg-[#E0F2FE] text-blue-500"
            />
          </div>
        </section>

        {/* Our Benefits */}
        <section className="bg-white py-24 lg:py-32 rounded-[3rem] lg:rounded-[5rem]">
          <div className="vis-container">
            <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-24 space-y-6">
              <h2 className="text-4xl lg:text-6xl font-extrabold text-vis-text tracking-tight">Our Benefits</h2>
              <p className="vis-body-text">Comprehensive support designed to empower your career and enhance your life.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              <BenefitCard 
                icon={Stethoscope} 
                title="Premium Healthcare" 
                description="Full medical, dental, and vision coverage for you and your family."
                colorClass="bg-[#F3E8FF] text-vis-purple"
              />
              <BenefitCard 
                icon={GraduationCap} 
                title="Learning & Growth" 
                description="Annual stipends for courses, books, and conferences to help you level up."
                colorClass="bg-[#FFF1E6] text-vis-orange"
              />
              <BenefitCard 
                icon={Home} 
                title="Flexible & Remote" 
                description="Work from where you're most productive with our 'Remote First' approach."
                colorClass="bg-[#E0F2FE] text-blue-500"
              />
              <BenefitCard 
                icon={Coffee} 
                title="Wellness Program" 
                description="Monthly fitness stipends and mental health support to keep you balanced."
                colorClass="bg-[#FFEBEE] text-red-500"
              />
            </div>
          </div>
        </section>

        {/* Life at VIS */}
        <section className="vis-section vis-container">
          <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-24 space-y-6">
            <h2 className="vis-heading-section">Life at VIS</h2>
            <p className="vis-body-text">A glimpse into our world, our people, and our playground.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 rounded-[2.5rem] lg:rounded-[3.5rem] overflow-hidden shadow-xl h-[500px] lg:h-[600px]">
              <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800" alt="Team meeting" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
            </div>
            <div className="lg:col-span-1 flex flex-col gap-8">
              <div className="rounded-[2.5rem] lg:rounded-[3.5rem] overflow-hidden shadow-xl flex-grow h-[284px]">
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" alt="Team dinner" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
              </div>
              <div className="rounded-[2.5rem] lg:rounded-[3.5rem] overflow-hidden shadow-xl flex-grow h-[284px]">
                <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800" alt="Office workspace" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
              </div>
            </div>
            <div className="lg:col-span-1 flex flex-col gap-8">
              <div className="rounded-[2.5rem] lg:rounded-[3.5rem] overflow-hidden shadow-xl flex-grow h-[284px]">
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" alt="Modern office" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
              </div>
              <div className="rounded-[2.5rem] lg:rounded-[3.5rem] overflow-hidden shadow-xl flex-grow h-[284px]">
                <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=800" alt="Tech workspace" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
              </div>
            </div>
          </div>
        </section>

        {/* Our Culture */}
        <section className="bg-white/50 py-24 lg:py-32 rounded-[3rem] lg:rounded-[5rem]">
          <div className="vis-container">
            <div className="mb-16 lg:mb-24 space-y-6 text-center lg:text-left">
              <h2 className="vis-heading-section">Our Culture</h2>
              <p className="vis-body-text max-w-3xl">
                We don't just build products; we build teams where everyone has the room to breathe, grow, and lead.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              <BenefitCard 
                icon={Home} 
                title="Remote First" 
                description="Work from anywhere. We believe in outcomes over office hours, giving you the freedom to design your ideal workspace."
                colorClass="bg-[#F3E8FF] text-vis-purple"
              />
              <BenefitCard 
                icon={Zap} 
                title="Innovation-Led" 
                description="R&D is in our DNA. Spend 10% of your time exploring new technologies and unconventional digital solutions."
                colorClass="bg-[#FFF1E6] text-vis-orange"
              />
              <BenefitCard 
                icon={TrendingUp} 
                title="Continuous Growth" 
                description="Annual learning stipends, weekly mentorship sessions, and a clear path to leadership. We grow when you grow."
                colorClass="bg-[#FFEBEE] text-red-500"
              />
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="vis-section vis-container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 lg:mb-24 gap-8">
            <div className="space-y-4 max-w-2xl text-center md:text-left w-full md:w-auto">
              <span className="vis-badge mx-auto md:mx-0">
                Career Opportunities
              </span>
              <h2 className="vis-heading-section">Open Positions</h2>
            </div>
            <div className="flex flex-wrap justify-center gap-3 lg:gap-4 bg-white p-2 rounded-2xl shadow-sm border border-gray-100 mx-auto md:mx-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 lg:px-8 py-2.5 lg:py-3 rounded-xl lg:rounded-2xl text-[10px] lg:text-xs font-black uppercase tracking-widest transition-all ${
                    activeCategory === cat 
                      ? 'bg-vis-beige text-vis-purple shadow-sm' 
                      : 'text-vis-muted hover:text-vis-purple'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:space-y-8 max-w-6xl mx-auto">
            <AnimatePresence mode='popLayout'>
              {filteredPositions.map((pos, idx) => (
                <motion.div
                  layout
                  key={pos.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.1, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                >
                  <PositionItem {...pos} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* CTA Section */}
        <section className="vis-section vis-container">
          <div className="vis-gradient-bg rounded-[3rem] lg:rounded-[5rem] p-12 lg:p-32 text-center text-white relative overflow-hidden shadow-2xl shadow-vis-purple/20">
            <div className="absolute top-0 left-0 w-full h-full bg-black/10" />
            <div className="relative z-10 space-y-12 max-w-4xl mx-auto">
              <h2 className="text-5xl lg:text-8xl font-extrabold leading-[1.05] tracking-tighter">
                Don't see a fit?
              </h2>
              <p className="text-white/80 max-w-2xl mx-auto text-lg lg:text-2xl leading-relaxed">
                We're always looking for exceptional talent. Send us an open application and tell us how you can help VIS shape the future.
              </p>
              <button className="px-12 py-5 bg-white text-vis-purple font-black rounded-2xl hover:scale-105 transition-transform shadow-2xl text-lg uppercase tracking-widest">
                Send Open Application
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Careers;
