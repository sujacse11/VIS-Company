import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { 
  MapPin, 
  Mail, 
  Phone, 
  Globe, 
  Link as LinkIcon, 
  Share2,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQItem = ({ question, answer, isOpen, onClick }) => (
  <div className="border-b border-gray-100 last:border-0">
    <button 
      onClick={onClick}
      className="w-full py-8 flex items-center justify-between text-left group transition-all"
    >
      <span className={`text-xl font-bold transition-colors tracking-tight ${isOpen ? 'text-vis-purple' : 'text-vis-text'}`}>
        {question}
      </span>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${isOpen ? 'bg-vis-purple border-vis-purple text-white rotate-180 shadow-lg shadow-vis-purple/20' : 'border-gray-200 text-vis-muted hover:border-vis-purple hover:text-vis-purple'}`}>
        <ChevronDown size={20} />
      </div>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="overflow-hidden"
        >
          <p className="pb-8 text-vis-muted text-lg leading-relaxed">
            {answer}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const Contact = () => {
  const [openFAQ, setOpenFAQ] = useState(0);

  const faqs = [
    {
      question: "What is your typical project timeline?",
      answer: "Depending on the complexity, a typical project ranges from 8 to 16 weeks. We prioritize quality and thoroughness at every stage of the design and development process."
    },
    {
      question: "Do you offer post-launch support?",
      answer: "Yes, we provide comprehensive post-launch support and maintenance packages to ensure your digital product continues to perform optimally as your business grows."
    },
    {
      question: "How do you handle project pricing?",
      answer: "We offer both fixed-price and time-and-materials engagements based on the project's requirements and scope clarity. Each proposal is tailored to your specific needs."
    },
    {
      question: "Can you work with our existing brand?",
      answer: "Absolutely. We often collaborate with internal teams to evolve or strictly adhere to existing brand guidelines while injecting our signature digital innovation."
    },
    {
      question: "What technologies do you specialize in?",
      answer: "Our core stack includes React, Node.js, TypeScript, and modern headless CMS platforms. We choose the best tools for each unique project challenge."
    }
  ];

  return (
    <div className="min-h-screen bg-vis-beige overflow-x-hidden">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="vis-container pt-32 lg:pt-48 pb-20 lg:pb-32">
          <div className="max-w-5xl space-y-8 mb-16 lg:mb-24 text-center lg:text-left mx-auto lg:mx-0">
            <h1 className="vis-heading-hero">
              Let's Build the <span className="vis-gradient-text">Luminous</span> Future.
            </h1>
            <p className="vis-body-text max-w-2xl mx-auto lg:mx-0">
              Whether you have a fully-formed idea or just a spark of inspiration, we're here to curate your digital presence into a masterpiece.
            </p>
          </div>

          {/* Contact Info Card */}
          <div className="vis-card bg-white/60 border-none p-10 lg:p-20 rounded-[3rem] lg:rounded-[4rem] shadow-2xl shadow-vis-purple/5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-24">
              {/* Studios */}
              <div className="space-y-8 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-4 text-vis-purple">
                  <div className="w-12 h-12 rounded-2xl bg-vis-purple/10 flex items-center justify-center">
                    <MapPin size={24} />
                  </div>
                  <h3 className="text-2xl font-black text-vis-text tracking-tight">Our Studios</h3>
                </div>
                <div className="text-vis-muted space-y-2 text-lg leading-relaxed">
                  <p>88 Luminous Drive, Creative Quarter</p>
                  <p>San Francisco, CA 94103</p>
                  <p>United States</p>
                </div>
              </div>

              {/* Direct Connect */}
              <div className="space-y-8 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-4 text-vis-purple">
                  <div className="w-12 h-12 rounded-2xl bg-vis-purple/10 flex items-center justify-center">
                    <Mail size={24} />
                  </div>
                  <h3 className="text-2xl font-black text-vis-text tracking-tight">Direct Connect</h3>
                </div>
                <div className="text-vis-muted space-y-2 text-lg leading-relaxed">
                  <p className="font-black text-vis-text hover:text-vis-purple transition-colors">
                    <a href="mailto:hello@vis-digital.com">hello@vis-digital.com</a>
                  </p>
                  <p>+1 (555) 234-5678</p>
                </div>
              </div>

              {/* Global Network */}
              <div className="space-y-8 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-4 text-vis-purple">
                  <div className="w-12 h-12 rounded-2xl bg-vis-purple/10 flex items-center justify-center">
                    <Share2 size={24} />
                  </div>
                  <h3 className="text-2xl font-black text-vis-text tracking-tight">Global Network</h3>
                </div>
                <div className="flex justify-center lg:justify-start gap-4">
                  {[Globe, LinkIcon, Share2].map((Icon, idx) => (
                    <button key={idx} className="w-14 h-14 rounded-full bg-vis-beige flex items-center justify-center text-vis-muted hover:bg-vis-purple hover:text-white transition-all shadow-sm hover:shadow-lg">
                      <Icon size={22} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* World Map Section */}
        <section className="vis-container pb-20 lg:pb-32">
          <div className="rounded-[3rem] lg:rounded-[4rem] overflow-hidden bg-vis-gradient p-1 shadow-2xl">
            <div className="bg-white rounded-[2.9rem] lg:rounded-[3.9rem] overflow-hidden relative group">
              <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1600" 
                alt="Global Presence Map" 
                className="w-full h-[400px] lg:h-[600px] object-cover opacity-30 grayscale group-hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-full h-2 vis-gradient-bg opacity-20 blur-sm"></div>
                <div className="absolute w-full h-px vis-gradient-bg opacity-50"></div>
              </div>
              <div className="absolute bottom-10 lg:bottom-16 left-1/2 -translate-x-1/2 px-10 py-4 bg-white/80 backdrop-blur-md rounded-full shadow-xl border border-white/40">
                <span className="text-xs font-black uppercase tracking-[0.3em] text-vis-purple">Operating in 12+ Countries</span>
              </div>
            </div>
          </div>
        </section>

        {/* Common Questions */}
        <section className="bg-white/50 py-24 lg:py-48 rounded-[3rem] lg:rounded-[5rem]">
          <div className="vis-container">
            <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-24 space-y-6">
              <h2 className="vis-heading-section">
                Common <span className="vis-gradient-text">Questions</span>
              </h2>
              <p className="vis-body-text">
                Quick answers to help you navigate our collaborative process.
              </p>
            </div>

            <div className="max-w-4xl mx-auto bg-white rounded-[3rem] lg:rounded-[4rem] p-10 lg:p-20 shadow-2xl shadow-vis-purple/5 border border-gray-50">
              {faqs.map((faq, idx) => (
                <FAQItem 
                  key={idx}
                  {...faq}
                  isOpen={openFAQ === idx}
                  onClick={() => setOpenFAQ(openFAQ === idx ? -1 : idx)}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
