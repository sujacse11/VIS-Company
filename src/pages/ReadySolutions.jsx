import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Search, ArrowRight, CreditCard, Package, Cpu, Mic } from 'lucide-react';

const SolutionCard = ({ title, description, image, icon: Icon, tags, colorClass }) => (
  <div className="vis-card p-0 overflow-hidden flex flex-col group border-none shadow-lg hover:shadow-2xl">
    <div className="aspect-video overflow-hidden relative">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-vis-text/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
    <div className="p-8 lg:p-10 space-y-8 flex-grow flex flex-col bg-white">
      <div className="flex justify-between items-start gap-4">
        <h3 className="text-2xl lg:text-3xl font-extrabold text-vis-text leading-tight group-hover:text-vis-purple transition-colors tracking-tight">
          {title}
        </h3>
        <div className={`p-3 rounded-2xl shadow-sm group-hover:scale-110 transition-transform duration-500 ${colorClass}`}>
          <Icon size={24} />
        </div>
      </div>
      <p className="text-vis-muted text-base leading-relaxed line-clamp-3">
        {description}
      </p>
      <div className="flex flex-wrap gap-2 pt-2">
        {tags.map((tag, idx) => (
          <span key={idx} className="px-4 py-1.5 rounded-full bg-vis-beige text-[10px] font-black text-vis-muted uppercase tracking-widest border border-gray-100">
            {tag}
          </span>
        ))}
      </div>
      <div className="pt-6 mt-auto">
        <button className="vis-btn-primary w-full py-4 text-sm font-black uppercase tracking-widest group/btn">
          Request Demo <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  </div>
);

const ReadySolutions = () => {
  const solutions = [
    {
      title: 'Billing Software',
      description: 'Automate complex revenue cycles with our enterprise-grade billing engine. Supports recurring subscriptions, multi-currency, and global tax compliance.',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800',
      icon: CreditCard,
      tags: ['Auto-Invoicing', 'Revenue Recovery', 'API First'],
      colorClass: 'bg-[#F3E8FF] text-vis-purple'
    },
    {
      title: 'Inventory System',
      description: 'Real-time visibility into your supply chain. Intelligent stock forecasting, multi-warehouse management, and barcode integration.',
      image: 'https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?auto=format&fit=crop&q=80&w=800',
      icon: Package,
      tags: ['Smart Forecasting', 'RFID Support', 'Batch Tracking'],
      colorClass: 'bg-[#FFF1E6] text-vis-orange'
    },
    {
      title: 'IoT Systems',
      description: 'Connect and monitor your hardware assets globally. Low-latency data processing and predictive maintenance alerts for industrial scale.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
      icon: Cpu,
      tags: ['Edge Computing', 'OTA Updates', 'Real-time Telemetry'],
      colorClass: 'bg-[#E0F2FE] text-blue-500'
    },
    {
      title: 'Voice Billing System',
      description: 'Voice-activated financial operations with AI-driven natural language processing. Seamlessly integrate voice commands into your billing workflow.',
      image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&q=80&w=800',
      icon: Mic,
      tags: ['NLP Integration', 'Voice Auth', 'Multilingual'],
      colorClass: 'bg-[#FFEBEE] text-red-500'
    }
  ];

  return (
    <div className="min-h-screen bg-vis-beige overflow-x-hidden">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="vis-container pt-32 lg:pt-48 pb-20 lg:pb-32">
          <div className="max-w-5xl mx-auto space-y-12 lg:space-y-16">
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto group">
              <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-vis-muted group-focus-within:text-vis-purple transition-colors" size={24} />
              <input 
                type="text" 
                placeholder="Search software ecosystems..." 
                className="w-full bg-white/60 backdrop-blur-xl border border-white rounded-[2rem] py-6 pl-20 pr-10 text-lg focus:outline-none focus:ring-4 focus:ring-vis-purple/10 shadow-2xl transition-all placeholder:text-vis-muted/40"
              />
            </div>

            <div className="space-y-8 text-center">
              <span className="vis-badge mx-auto">
                Pre-built Excellence
              </span>
              <h1 className="vis-heading-hero">
                Ready <span className="vis-gradient-text">Solutions</span> <br />
                for Modern Enterprise.
              </h1>
              <p className="vis-body-text max-w-3xl mx-auto">
                Skip the development cycle with our battle-tested, highly customizable software ecosystems. Designed for scale, security, and seamless integration.
              </p>
            </div>
          </div>
        </section>

        {/* Solutions Grid */}
        <section className="vis-container pb-20 lg:pb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {solutions.map((solution, idx) => (
              <SolutionCard key={idx} {...solution} />
            ))}
          </div>
        </section>

        {/* Custom Fit CTA */}
        <section className="vis-container pb-24 lg:pb-48">
          <div className="vis-card bg-white/40 border-none p-12 lg:p-32 text-center rounded-[3rem] lg:rounded-[5rem] relative overflow-hidden shadow-2xl shadow-vis-purple/5">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-vis-purple/5 blur-[120px] rounded-full -mr-72 -mt-72" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-vis-orange/5 blur-[120px] rounded-full -ml-72 -mb-72" />
            
            <div className="relative z-10 space-y-12 max-w-4xl mx-auto">
              <h2 className="text-5xl lg:text-8xl font-extrabold text-vis-text leading-[1.05] tracking-tighter">
                Need a Custom <span className="italic underline decoration-vis-purple decoration-wavy decoration-offset-8">Fit</span>?
              </h2>
              <p className="text-vis-muted text-lg lg:text-2xl leading-relaxed">
                Our ready solutions are built to be modular. We can tailor every single component to meet your unique business logic and brand identity.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 lg:gap-8 pt-6">
                <button className="vis-btn-primary px-12 py-5 shadow-2xl shadow-vis-purple/20 text-lg font-black uppercase tracking-widest">
                  Consult Our Architects
                </button>
                <button className="px-12 py-5 rounded-2xl border-2 border-gray-100 font-black text-vis-text hover:bg-vis-text hover:text-white transition-all text-lg uppercase tracking-widest bg-white/50">
                  View Pricing Models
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

export default ReadySolutions;
