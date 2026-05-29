import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Filter, Send } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const BlogCard = ({ category, title, description, image }) => (
  <div className="vis-card p-0 overflow-hidden group border-none shadow-lg hover:shadow-2xl">
    <div className="aspect-[4/3] overflow-hidden relative">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
      <span className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-vis-purple text-white text-[10px] font-black uppercase tracking-widest shadow-lg">
        {category}
      </span>
    </div>
    <div className="p-8 lg:p-10 space-y-6">
      <h3 className="text-2xl font-extrabold text-vis-text leading-tight group-hover:text-vis-purple transition-colors tracking-tight">
        {title}
      </h3>
      <p className="text-vis-muted text-base leading-relaxed line-clamp-3">
        {description}
      </p>
      <button className="flex items-center text-vis-purple text-xs font-black uppercase tracking-[0.2em] group/btn">
        <span className="border-b-2 border-vis-purple/20 group-hover/btn:border-vis-purple transition-all pb-1 flex items-center gap-3">
          Read Full Story <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
        </span>
      </button>
    </div>
  </div>
);

const Blog = () => {
  const recentArticles = [
    {
      category: 'Web Dev',
      title: 'Performance-First Architectures',
      description: 'Building for speed without compromising aesthetic integrity. Why hydration matters in the modern web stack.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800'
    },
    {
      category: 'Design',
      title: 'Beyond Minimalism: The Return of Detail',
      description: 'Exploring the shift from flat design towards layered, texture-rich interfaces that demand emotional engagement.',
      image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800'
    },
    {
      category: 'Business',
      title: 'The ROI of User Delight',
      description: 'Quantifying the impact of micro-interactions and brand personality on long-term user retention and conversion rates.',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="min-h-screen bg-vis-beige overflow-x-hidden">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="vis-container pt-32 lg:pt-48 pb-20">
          <div className="space-y-8 max-w-4xl mb-16 lg:mb-24 text-center lg:text-left">
            <div className="flex items-center gap-3 px-5 py-2 rounded-full bg-[#EAE3FF] text-vis-purple w-fit mx-auto lg:mx-0 shadow-sm">
              <Sparkles size={16} className="fill-current" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Luminous Journal</span>
            </div>
            <h1 className="vis-heading-hero">
              Insights & <span className="vis-gradient-text">Innovation</span>
            </h1>
            <p className="vis-body-text max-w-2xl mx-auto lg:mx-0">
              Exploring the intersection of high-end design, future-proof engineering, and creative strategy for the modern digital era.
            </p>
          </div>

          {/* Featured Article */}
          <div className="vis-card p-0 overflow-hidden flex flex-col lg:flex-row shadow-2xl border-none">
            <div className="lg:w-3/5 bg-vis-text overflow-hidden aspect-video lg:aspect-auto">
              <img 
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200" 
                alt="Featured Article" 
                className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-1000"
              />
            </div>
            <div className="lg:w-2/5 p-10 lg:p-20 flex flex-col justify-center space-y-8 bg-white">
              <div className="flex items-center gap-4">
                <span className="px-4 py-1.5 rounded-full bg-vis-purple text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-vis-purple/20">AI & Design</span>
                <span className="text-[10px] font-black text-vis-muted uppercase tracking-widest">12 min read</span>
              </div>
              <h2 className="text-3xl lg:text-5xl font-extrabold text-vis-text leading-[1.2] tracking-tight">
                How Generative AI is Redefining the Creative Workflow in 2024
              </h2>
              <p className="text-vis-muted text-lg leading-relaxed">
                Discover the tools and methodologies our agency uses to augment human creativity with machine intelligence.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-8 pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-vis-purple/20 shadow-md">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100" alt="Elena Vance" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-black text-vis-text tracking-tight">Elena Vance</p>
                    <p className="text-[9px] text-vis-muted uppercase font-black tracking-[0.2em]">Creative Director</p>
                  </div>
                </div>
                <button className="vis-btn-primary px-10 py-4 text-sm group w-full sm:w-auto">
                  Read More <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Articles */}
        <section className="vis-container py-20 lg:py-32">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-16 lg:mb-24 gap-8 border-b border-gray-100 pb-12">
            <div className="space-y-4 text-center sm:text-left">
              <h2 className="text-4xl lg:text-6xl font-extrabold text-vis-text tracking-tight relative inline-block">
                Recent Articles
                <span className="absolute -bottom-4 left-0 w-16 h-2 vis-gradient-bg rounded-full hidden sm:block" />
              </h2>
            </div>
            <button className="w-14 h-14 rounded-full border border-gray-200 text-vis-muted hover:border-vis-purple hover:text-vis-purple transition-all bg-white shadow-sm flex items-center justify-center">
              <Filter size={24} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {recentArticles.map((article, idx) => (
              <BlogCard key={idx} {...article} />
            ))}
          </div>

          <div className="flex justify-center mt-20 lg:mt-32">
            <button className="px-12 py-5 rounded-2xl border-2 border-vis-purple/20 text-vis-purple font-black hover:bg-vis-purple hover:text-white transition-all text-lg uppercase tracking-widest bg-white shadow-sm">
              Load More Articles
            </button>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="vis-container pb-24 lg:pb-32">
          <div className="vis-card bg-white/40 border-none p-12 lg:p-32 text-center rounded-[3rem] lg:rounded-[5rem] relative overflow-hidden shadow-2xl shadow-vis-purple/5">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-vis-purple/5 blur-[120px] rounded-full -mr-72 -mt-72" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-vis-orange/5 blur-[120px] rounded-full -ml-72 -mb-72" />
            
            <div className="relative z-10 space-y-10 lg:space-y-12 max-w-3xl mx-auto">
              <h2 className="text-5xl lg:text-8xl font-extrabold text-vis-text leading-[1.05] tracking-tighter">
                Stay <span className="vis-gradient-text italic">Luminous</span>
              </h2>
              <p className="text-vis-muted text-lg lg:text-2xl leading-relaxed">
                Join over 5,000+ creators and innovators. Get curated insights on design and digital strategy delivered straight to your inbox once a month.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-6 pt-6">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="flex-grow w-full bg-white border border-gray-100 rounded-2xl py-5 px-10 text-lg focus:outline-none focus:ring-2 focus:ring-vis-purple/20 shadow-lg"
                />
                <button className="vis-btn-primary w-full sm:w-auto px-12 py-5 text-lg shadow-2xl shadow-vis-purple/20 font-black uppercase tracking-widest">
                  Subscribe
                </button>
              </div>
              <p className="text-[10px] text-vis-muted uppercase tracking-[0.4em] font-black opacity-50">
                We value your privacy. No spam, ever.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
