
import React, { useState } from 'react';
import { SERVICES, getWhatsAppLink } from '../constants';
import { ChevronRight, ArrowRight, Zap } from 'lucide-react';

const Services: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(SERVICES[0].id);

  const currentCategory = SERVICES.find(s => s.id === activeCategory);

  return (
    <section id="services" className="py-32 bg-slate-950 relative">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-blue-600/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8">
            <Zap className="w-4 h-4 text-blue-400" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400">Full Spectrum Compliance</span>
          </div>
          <h2 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter uppercase leading-[0.9]">
            The <span className="text-blue-500 italic">Command</span> <br /> Center
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-xl font-medium">
            From inception to global scale, our modules are engineered to handle every compliance vector.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Module Selector */}
          <div className="lg:w-[400px] space-y-4">
            {SERVICES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`w-full text-left p-8 rounded-[2rem] border transition-all duration-500 flex items-center justify-between group relative overflow-hidden ${
                    isActive 
                    ? 'bg-blue-600 border-blue-500 text-white shadow-3xl shadow-blue-600/20 translate-x-4' 
                    : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/[0.08] hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-6 relative z-10">
                    <div className={`p-4 rounded-2xl transition-all duration-500 ${isActive ? 'bg-white/20 rotate-12 scale-110' : 'bg-slate-900 group-hover:bg-slate-800'}`}>
                      <Icon size={28} />
                    </div>
                    <div>
                       <span className={`block font-black uppercase text-xs tracking-widest mb-1 ${isActive ? 'text-blue-200' : 'text-slate-500'}`}>MODULE</span>
                       <span className="text-lg font-black tracking-tight">{cat.category}</span>
                    </div>
                  </div>
                  {isActive && (
                    <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-white/10 to-transparent"></div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Execution Panel */}
          <div className="flex-1 glass-card rounded-[3.5rem] p-10 md:p-20 relative overflow-hidden">
             {/* Decorative Background Icon */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-20 opacity-[0.03] pointer-events-none scale-150">
                {currentCategory && <currentCategory.icon size={400} />}
             </div>
             
             <div className="relative z-10">
               <div className="flex items-center justify-between mb-16">
                  <div>
                    <h3 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter">
                      {currentCategory?.category}
                    </h3>
                    <div className="h-1.5 w-32 bg-blue-600 rounded-full"></div>
                  </div>
                  <div className="hidden sm:flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">System Ready</span>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {currentCategory?.items.map((item, i) => (
                    <a 
                      key={i} 
                      href={getWhatsAppLink(item.whatsappMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-8 bg-slate-900/40 rounded-3xl border border-white/5 group hover:border-blue-500/50 hover:bg-blue-600/[0.02] transition-all duration-500 block"
                    >
                      <h4 className="text-xl font-black text-white mb-3 flex items-center gap-3 tracking-tight group-hover:text-blue-400 transition-colors">
                        {item.title}
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
                      </h4>
                      <p className="text-slate-500 text-sm leading-relaxed font-medium">
                        {item.description}
                      </p>
                    </a>
                  ))}
               </div>

               <div className="mt-16 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-10">
                  <div className="flex items-center gap-4 text-slate-500">
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center">
                      <Zap className="w-6 h-6 text-blue-500" />
                    </div>
                    <p className="text-xs font-black uppercase tracking-[0.2em]">
                      24/7 Expert Support Active
                    </p>
                  </div>
                  <a 
                    href={getWhatsAppLink(`Hello! I'm looking for expert consultation in the category: ${currentCategory?.category}. Let's discuss my requirements.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-10 py-5 bg-white text-slate-950 font-black rounded-2xl uppercase tracking-widest shadow-xl hover:scale-105 transition-all text-sm"
                  >
                    Consult Module
                  </a>
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;