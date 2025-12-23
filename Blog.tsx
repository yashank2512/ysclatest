
import React from 'react';
import { BLOG_POSTS, getWhatsAppLink } from '../constants';
import { Calendar, ArrowRight, Lightbulb } from 'lucide-react';

const Blog: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-full mb-6">
            <Lightbulb className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-black uppercase tracking-widest text-blue-400">Knowledge Hub</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter">
            Startup <span className="text-gradient">Insights</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Latest tax updates, compliance news, and growth strategies curated specifically for entrepreneurs in India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {BLOG_POSTS.map((post, index) => {
            const Icon = post.icon;
            return (
              <a 
                key={index} 
                href={getWhatsAppLink(post.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-[2.5rem] overflow-hidden border-white/5 group hover:border-blue-500/30 transition-all duration-500 flex flex-col hover:-translate-y-2"
              >
                <div className="p-10 flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-slate-900 rounded-2xl group-hover:bg-blue-600 transition-colors">
                      <Icon size={24} className="text-blue-400 group-hover:text-white" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover:text-blue-400">
                      {post.category}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 leading-tight group-hover:text-blue-400 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">
                    {post.excerpt}
                  </p>
                  
                  <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-2 text-white font-black text-[10px] uppercase tracking-widest group/btn">
                      Discuss <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Newsletter / CTA */}
        <div className="mt-24 p-12 bg-white rounded-[3rem] text-slate-950 flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl">
           <div className="max-w-xl text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">Never miss a compliance deadline.</h2>
              <p className="text-slate-600 font-medium italic">Join 500+ Udaipur founders getting weekly tax updates via WhatsApp.</p>
           </div>
           <a 
             href={getWhatsAppLink("Hi! I'd like to join your WhatsApp broadcast list for weekly tax and compliance updates. Please add me.")}
             target="_blank"
             rel="noopener noreferrer"
             className="px-10 py-5 bg-blue-600 text-white font-black rounded-2xl uppercase tracking-widest shadow-xl shadow-blue-600/20 hover:scale-105 active:scale-95 transition-all whitespace-nowrap text-center"
           >
             Join broadcast list
           </a>
        </div>
      </div>
    </div>
  );
};

export default Blog;
