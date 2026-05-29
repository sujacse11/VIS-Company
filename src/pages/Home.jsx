import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Monitor, Layers, Zap, Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ExpertiseCard = ({ icon: Icon, title, description, features, colorClass }) => (
  <div className="vis-card flex flex-col h-full group">
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-8 ${colorClass}`}>
      <Icon size={24} />
    </div>
    <h3 className="vis-heading-card mb-4">{title}</h3>
    <p className="text-vis-muted text-sm lg:text-base leading-relaxed mb-8 flex-grow">
      {description}
    </p>
    <ul className="space-y-4">
      {features.map((feature, idx) => (
        <li key={idx} className="flex items-center text-sm font-bold text-vis-text">
          <div className="mr-3 flex items-center justify-center w-5 h-5 rounded-full border border-vis-purple/20 bg-vis-purple/5">
            <Check size={12} className="text-vis-purple" />
          </div>
          {feature}
        </li>
      ))}
    </ul>
  </div>
);

const Home = () => {
  return (
    <div className="min-h-screen bg-vis-beige overflow-x-hidden">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="vis-container pt-32 lg:pt-48 pb-20 lg:pb-32 relative">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="flex-1 space-y-8 relative z-10 text-center lg:text-left">
              <h1 className="vis-heading-hero">
                Transforming <br />
                Ideas into <br />
                <span className="vis-gradient-text">Digital Reality</span>
              </h1>
              <p className="vis-body-text max-w-xl mx-auto lg:mx-0">
                We design and build premium digital experiences for forward-thinking brands. Boutique quality at a global scale.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 pt-4">
                <Link to="/get-estimate">
                  <button className="vis-btn-primary px-10 py-4 text-lg shadow-2xl shadow-vis-purple/20 group">
                    Get Started
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
                <Link to="/portfolio" className="flex items-center gap-2 font-black text-[13px] uppercase tracking-widest text-vis-text hover:text-vis-purple transition-colors group">
                  View Portfolio <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
            
            <div className="flex-1 relative w-full max-w-2xl lg:max-w-none">
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl bg-white/40 backdrop-blur-sm p-3 lg:p-4 border border-white/50">
                <div className="bg-white rounded-[2.5rem] overflow-hidden relative aspect-[4/3] lg:aspect-auto">
                  <img 
                    src="https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=1000" 
                    alt="Digital Innovation" 
                    className="w-full h-full object-cover opacity-90"
                  />
                  {/* Floating Badges */}
                  <div className="absolute top-10 right-[-20px] bg-white rounded-2xl p-6 shadow-xl border border-gray-100 transform rotate-3 hover:rotate-0 transition-transform duration-500 hidden xl:block">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-vis-orange/10 flex items-center justify-center text-vis-orange font-black text-xl">
                        98%
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-vis-muted uppercase tracking-[0.2em]">Client Retention</p>
                        <div className="flex text-vis-orange gap-0.5">
                          {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-10 left-[-20px] bg-white rounded-2xl p-6 shadow-xl border border-gray-100 transform -rotate-3 hover:rotate-0 transition-transform duration-500 hidden xl:block">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-vis-purple/10 flex items-center justify-center text-vis-purple">
                        <Zap size={24} fill="currentColor" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-vis-muted uppercase tracking-[0.2em]">Fast Delivery</p>
                        <p className="text-sm font-black text-vis-text">Projects in weeks.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Background glows */}
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-vis-purple/10 blur-[120px] rounded-full"></div>
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-vis-orange/10 blur-[120px] rounded-full"></div>
            </div>
          </div>
        </section>

        {/* Trusted By Section */}
        <section className="vis-container py-12 lg:py-16">
          <div className="text-center space-y-10">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-vis-muted">Trusted by Industry Leaders</h4>
            <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-24 opacity-30 grayscale contrast-125">
              {['TECHNO', 'VELOCITY', 'Aura', 'S-CORP', 'nebula.'].map((logo) => (
                <span key={logo} className="text-xl lg:text-3xl font-black tracking-tighter italic">{logo}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Expertise Section */}
        <section className="vis-section vis-container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 lg:mb-24 gap-8">
            <div className="space-y-4 max-w-3xl">
              <span className="vis-badge">Expertise</span>
              <h2 className="vis-heading-section">
                We build modern digital infrastructures for the web.
              </h2>
            </div>
            <Link to="/services" className="flex items-center gap-2 font-black text-[13px] uppercase tracking-widest text-vis-purple hover:underline transition-all group pb-2">
              View All Services <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ExpertiseCard 
              icon={Monitor}
              title="Web Development"
              description="Scalable, responsive, and blazing-fast web applications built with the latest technologies like Next.js and Tailwind."
              features={['React / Next.js', 'E-commerce Engines', 'Custom CMS']}
              colorClass="bg-[#F3E8FF] text-vis-purple"
            />
            <ExpertiseCard 
              icon={Layers}
              title="UI/UX Design"
              description="User-centric designs that convert. We create emotional connections through thoughtful visual storytelling."
              features={['Design Systems', 'Rapid Prototyping', 'User Research']}
              colorClass="bg-[#FFF1E6] text-vis-orange"
            />
            <ExpertiseCard 
              icon={Zap}
              title="Digital Strategy"
              description="Data-driven roadmaps to help your business navigate the complex landscape of digital growth."
              features={['Product Roadmap', 'SEO Mastery', 'Conversion Optimization']}
              colorClass="bg-[#FFEBEE] text-red-500"
            />
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="vis-container pb-20 lg:pb-32">
          <div className="bg-vis-text rounded-[3rem] lg:rounded-[5rem] p-10 lg:p-24 relative overflow-hidden">
            {/* Decorative glows */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-vis-purple/20 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-vis-orange/10 blur-[150px] rounded-full -translate-x-1/2 translate-y-1/2"></div>

            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24 relative z-10">
              <div className="flex-1 space-y-10">
                <h2 className="text-4xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight">
                  Why partners choose VIS over the competition.
                </h2>
                <p className="text-white/60 text-lg lg:text-xl leading-relaxed max-w-xl">
                  We aren't just an agency; we are your technical co-founders. We focus on outcome-driven design and clean, maintainable code.
                </p>
                <div className="grid grid-cols-2 gap-x-8 gap-y-12">
                  {[
                    { val: '50+', label: 'Projects Launched' },
                    { val: '20+', label: 'Clients Served' },
                    { val: '12k', label: 'Hours Crafted' },
                    { val: '100%', label: 'Commitment' }
                  ].map((stat) => (
                    <div key={stat.label} className="space-y-2">
                      <div className="text-4xl lg:text-5xl font-black text-white">{stat.val}</div>
                      <div className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 w-full">
                <div className="rounded-[2.5rem] lg:rounded-[4rem] overflow-hidden shadow-2xl border border-white/10 aspect-square lg:aspect-auto">
                  <img 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                    alt="Team collaboration" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Crafted Excellence (Portfolio Teaser) */}
        <section className="vis-section vis-container">
          <div className="text-center space-y-6 mb-16 lg:mb-24">
            <h2 className="vis-heading-section">Crafted Excellence.</h2>
            <p className="vis-body-text max-w-2xl mx-auto">
              Selected works that define our standard of digital artistry.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Big Project */}
            <div className="lg:col-span-2 group cursor-pointer">
              <div className="rounded-[2.5rem] lg:rounded-[4rem] overflow-hidden aspect-[16/9] lg:aspect-[21/9] relative bg-vis-text">
                <img 
                  src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200" 
                  alt="Zenith Health App" 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-16 text-white bg-gradient-to-t from-vis-text/90 via-vis-text/20 to-transparent">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-vis-purple mb-4">Product Design</span>
                  <div className="flex items-center justify-between">
                    <h3 className="text-3xl lg:text-5xl font-extrabold tracking-tight">Zenith Health App</h3>
                    <div className="text-sm font-black opacity-40 italic tracking-widest">2024</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Smaller Projects */}
            <div className="group cursor-pointer">
              <div className="rounded-[2.5rem] lg:rounded-[3.5rem] overflow-hidden aspect-[4/3] relative bg-[#2D4A4F]">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" 
                  alt="Nova Minimalist Store" 
                  className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-12 text-white bg-gradient-to-t from-black/80 to-transparent">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-vis-orange mb-4">E-commerce</span>
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl lg:text-4xl font-extrabold tracking-tight">Nova Minimalist Store</h3>
                    <div className="text-sm font-black opacity-40 italic tracking-widest">2023</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="group cursor-pointer">
              <div className="rounded-[2.5rem] lg:rounded-[3.5rem] overflow-hidden aspect-[4/3] relative bg-[#3D5A50]">
                <img 
                  src="https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=800" 
                  alt="Echo Branding System" 
                  className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-12 text-white bg-gradient-to-t from-black/80 to-transparent">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-vis-purple mb-4">Branding</span>
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl lg:text-4xl font-extrabold tracking-tight">Echo Branding System</h3>
                    <div className="text-sm font-black opacity-40 italic tracking-widest">2023</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="vis-container py-20 lg:py-32 bg-white/40 rounded-[3rem] lg:rounded-[5rem] mb-20 lg:mb-32">
          <div className="text-center mb-16 lg:mb-24">
            <h2 className="text-3xl lg:text-5xl font-extrabold text-vis-text tracking-tight">What Our Clients Say</h2>
          </div>
          
          <div className="max-w-4xl mx-auto relative px-4">
            <div className="vis-card bg-white p-10 lg:p-24 shadow-xl shadow-vis-purple/5 relative overflow-hidden border-none">
              <div className="absolute top-10 left-10 text-vis-purple/5 pointer-events-none">
                <svg width="160" height="160" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C15.4647 8 15.017 8.44772 15.017 9V12C15.017 12.5523 14.5693 13 14.017 13H12.017V21H14.017ZM5.017 21L5.017 18C5.017 16.8954 5.91243 16 7.017 16H10.017C10.5693 16 11.017 15.5523 11.017 15V9C11.017 8.44772 10.5693 8 10.017 8H7.017C6.46472 8 6.017 8.44772 6.017 9V12C6.017 12.5523 5.56928 13 5.017 13H3.017V21H5.017Z" /></svg>
              </div>
              <div className="relative z-10 space-y-12 text-center">
                <p className="text-xl lg:text-4xl font-bold text-vis-text leading-[1.4] tracking-tight">
                  "VIS transformed our legacy system into a high-converting digital masterpiece. Their attention to detail and technical prowess is unmatched in the industry."
                </p>
                <div className="flex flex-col items-center space-y-6">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-vis-beige shadow-xl">
                    <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200" alt="Marcus Sterling" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-xl font-black text-vis-text tracking-tight">Marcus Sterling</div>
                    <div className="text-[10px] font-black uppercase tracking-[0.3em] text-vis-muted mt-1">CEO, Technova Systems</div>
                  </div>
                </div>
              </div>
            </div>
            {/* Indicators */}
            <div className="flex justify-center gap-3 mt-12">
              <div className="w-12 h-1.5 bg-vis-purple rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-vis-purple/20 rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-vis-purple/20 rounded-full"></div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="vis-container pb-24 lg:pb-32">
          <div className="vis-gradient-bg rounded-[3rem] lg:rounded-[5rem] p-12 lg:p-32 text-center text-white relative overflow-hidden shadow-2xl shadow-vis-purple/20">
            <div className="absolute top-0 left-0 w-full h-full bg-black/5"></div>
            <div className="relative z-10 space-y-12">
              <h2 className="text-5xl lg:text-8xl font-extrabold leading-[1.05] tracking-tighter">
                Let's Build Something <br /> Amazing Together
              </h2>
              <p className="text-white/80 max-w-2xl mx-auto text-lg lg:text-2xl leading-relaxed">
                Ready to take your digital presence to the next level? Our team is standing by to help you scale.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 lg:gap-8 pt-6">
                <button className="px-12 py-5 bg-white text-vis-purple font-black rounded-2xl hover:scale-105 transition-transform shadow-2xl text-lg uppercase tracking-widest">
                  Start Your Project
                </button>
                <button className="px-12 py-5 border-2 border-white/30 text-white font-black rounded-2xl hover:bg-white/10 transition-colors text-lg uppercase tracking-widest">
                  Free Consultation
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

export default Home;
