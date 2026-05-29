import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Shield, ChevronDown } from 'lucide-react';

const GetEstimate = () => {
  return (
    <div className="min-h-screen bg-vis-beige overflow-x-hidden">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="vis-container pt-32 lg:pt-48 pb-16 lg:pb-24 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="vis-heading-hero">
              Let's Build Something <br />
              <span className="text-vis-purple">Extraordinary.</span>
            </h1>
            <p className="vis-body-text max-w-2xl mx-auto">
              Tell us about your vision. Our team of digital artisans will craft a tailored strategy to bring your project to life.
            </p>
          </div>
        </section>

        {/* Estimate Form Card */}
        <section className="vis-container pb-20 lg:pb-32">
          <div className="vis-card bg-white/80 border-none p-8 lg:p-20 rounded-[3rem] lg:rounded-[4rem] shadow-2xl shadow-vis-purple/5 max-w-5xl mx-auto">
            <form className="space-y-16">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                {/* Name */}
                <div className="space-y-3 group">
                  <label className="text-[10px] font-black text-vis-muted uppercase tracking-[0.2em] transition-colors group-focus-within:text-vis-purple">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-transparent border-b border-gray-200 py-4 focus:outline-none focus:border-vis-purple transition-all text-vis-text font-bold text-lg placeholder:text-vis-muted/30"
                    placeholder="Enter your full name"
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-3 group">
                  <label className="text-[10px] font-black text-vis-muted uppercase tracking-[0.2em] transition-colors group-focus-within:text-vis-purple">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full bg-transparent border-b border-gray-200 py-4 focus:outline-none focus:border-vis-purple transition-all text-vis-text font-bold text-lg placeholder:text-vis-muted/30"
                    placeholder="hello@example.com"
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-3 group">
                  <label className="text-[10px] font-black text-vis-muted uppercase tracking-[0.2em] transition-colors group-focus-within:text-vis-purple">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full bg-transparent border-b border-gray-200 py-4 focus:outline-none focus:border-vis-purple transition-all text-vis-text font-bold text-lg placeholder:text-vis-muted/30"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                {/* Project Type */}
                <div className="space-y-3 group relative">
                  <label className="text-[10px] font-black text-vis-purple uppercase tracking-[0.2em]">Project Type</label>
                  <div className="relative">
                    <select className="w-full bg-transparent border-b border-gray-200 py-4 focus:outline-none focus:border-vis-purple transition-all text-vis-text font-bold text-lg appearance-none cursor-pointer">
                      <option value="" disabled selected>Select a service</option>
                      <option value="web">Web Development</option>
                      <option value="mobile">App Development</option>
                      <option value="design">UI/UX Design</option>
                      <option value="branding">Branding</option>
                    </select>
                    <ChevronDown size={20} className="absolute right-0 top-1/2 -translate-y-1/2 text-vis-muted pointer-events-none" />
                  </div>
                </div>

                {/* Budget Range */}
                <div className="space-y-3 group relative">
                  <label className="text-[10px] font-black text-vis-purple uppercase tracking-[0.2em]">Budget Range</label>
                  <div className="relative">
                    <select className="w-full bg-transparent border-b border-gray-200 py-4 focus:outline-none focus:border-vis-purple transition-all text-vis-text font-bold text-lg appearance-none cursor-pointer">
                      <option value="" disabled selected>Select budget</option>
                      <option value="small">$5k - $10k</option>
                      <option value="medium">$10k - $25k</option>
                      <option value="large">$25k - $50k</option>
                      <option value="enterprise">$50k+</option>
                    </select>
                    <ChevronDown size={20} className="absolute right-0 top-1/2 -translate-y-1/2 text-vis-muted pointer-events-none" />
                  </div>
                </div>

                {/* Timeline */}
                <div className="space-y-3 group relative">
                  <label className="text-[10px] font-black text-vis-purple uppercase tracking-[0.2em]">Timeline</label>
                  <div className="relative">
                    <select className="w-full bg-transparent border-b border-gray-200 py-4 focus:outline-none focus:border-vis-purple transition-all text-vis-text font-bold text-lg appearance-none cursor-pointer">
                      <option value="" disabled selected>Select timeline</option>
                      <option value="asap">ASAP</option>
                      <option value="1-2-months">1-2 Months</option>
                      <option value="3-6-months">3-6 Months</option>
                      <option value="6-months-plus">6+ Months</option>
                    </select>
                    <ChevronDown size={20} className="absolute right-0 top-1/2 -translate-y-1/2 text-vis-muted pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Project Description */}
              <div className="space-y-6 group pt-4">
                <label className="text-[10px] font-black text-vis-muted uppercase tracking-[0.2em] transition-colors group-focus-within:text-vis-purple">Tell us about your project</label>
                <textarea 
                  rows="4"
                  className="w-full bg-transparent border-b border-gray-200 py-4 focus:outline-none focus:border-vis-purple transition-all text-vis-text font-bold text-lg resize-none placeholder:text-vis-muted/30"
                  placeholder="Briefly describe your goals, requirements, and any specific challenges you're facing..."
                ></textarea>
              </div>

              {/* Form Footer */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-10 pt-12 border-t border-gray-100">
                <div className="flex items-center gap-4 text-vis-muted text-center md:text-left">
                  <div className="w-10 h-10 rounded-full bg-vis-purple/10 flex items-center justify-center shrink-0">
                    <Shield size={20} className="text-vis-purple" />
                  </div>
                  <span className="text-xs font-bold tracking-tight leading-relaxed max-w-xs">Your data is securely processed and never shared with third parties.</span>
                </div>
                <button type="submit" className="vis-btn-primary px-12 py-5 shadow-2xl shadow-vis-purple/20 w-full md:w-auto text-lg uppercase tracking-widest font-black">
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Process Section */}
        <section className="vis-container pb-32 lg:pb-48">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="vis-card bg-white/40 border-none p-10 lg:p-12 rounded-[2.5rem] lg:rounded-[3rem] space-y-6 hover:bg-white/60 transition-all shadow-xl shadow-vis-purple/5">
              <div className="w-12 h-12 rounded-2xl bg-vis-purple/10 flex items-center justify-center text-vis-purple font-black text-xl">1</div>
              <h3 className="text-2xl font-black text-vis-text tracking-tight">Rapid Kickoff</h3>
              <p className="text-vis-muted text-lg leading-relaxed">
                Most estimate requests are reviewed and responded to within 24 hours.
              </p>
            </div>
            <div className="vis-card bg-white/40 border-none p-10 lg:p-12 rounded-[2.5rem] lg:rounded-[3rem] space-y-6 hover:bg-white/60 transition-all shadow-xl shadow-vis-purple/5">
              <div className="w-12 h-12 rounded-2xl bg-vis-orange/10 flex items-center justify-center text-vis-orange font-black text-xl">2</div>
              <h3 className="text-2xl font-black text-vis-text tracking-tight">Expert Review</h3>
              <p className="text-vis-muted text-lg leading-relaxed">
                Your project is analyzed by our lead strategists, not just a sales rep.
              </p>
            </div>
            <div className="vis-card bg-white/40 border-none p-10 lg:p-12 rounded-[2.5rem] lg:rounded-[3rem] space-y-6 hover:bg-white/60 transition-all shadow-xl shadow-vis-purple/5">
              <div className="w-12 h-12 rounded-2xl bg-vis-purple/10 flex items-center justify-center text-vis-purple font-black text-xl">3</div>
              <h3 className="text-2xl font-black text-vis-text tracking-tight">Tailored Strategy</h3>
              <p className="text-vis-muted text-lg leading-relaxed">
                Receive a custom roadmap and preliminary architecture for your vision.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default GetEstimate;
