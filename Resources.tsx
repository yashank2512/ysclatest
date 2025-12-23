
import React from 'react';
import { RESOURCES, getWhatsAppLink } from '../constants';
import { Download, ExternalLink, Box } from 'lucide-react';

const Resources: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 px-4 py-2 rounded-full mb-6">
            <Box className="w-4 h-4 text-purple-400" />
            <span className="text-xs font-black uppercase tracking-widest text-purple-400">Toolkit for Founders</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter">
            Startup <span className="text-gradient bg-gradient-to-r from-purple-400 to-blue-500">Resources</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Free tools, checklists, and templates to help you navigate the Indian business ecosystem. Built for growth-oriented startups.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {RESOURCES.map((res, index) => {
            const Icon = res.icon;
            return (
              <a 
                key={index} 
                href={getWhatsAppLink(res.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="p-10 bg-slate-900/40 rounded-[2.5rem] border border-white/5 hover:border-purple-500/30 transition-all duration-500 relative group overflow-hidden block hover:-translate-y-2"
              >
                <div className="absolute -top-4 -right-4 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl group-hover:bg-purple-500/10 transition-all"></div>
                
                <div className="mb-8 p-5 inline-block bg-slate-800 rounded-3xl group-hover:bg-purple-600 transition-colors">
                  <Icon size={32} className="text-blue-400 group-hover:text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4">{res.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-10 h-16 overflow-hidden">
                  {res.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-black text-slate-400 uppercase tracking-widest border border-white/5">
                    {res.type}
                  </span>
                  <div className="p-4 bg-white text-slate-950 rounded-2xl group-hover:bg-purple-500 group-hover:text-white transition-all shadow-lg">
                    <Download className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Feature Banner */}
        <div className="mt-20 relative rounded-[3rem] overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-900 p-12 md:p-20 text-white shadow-2xl">
           <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="max-w-2xl text-center lg:text-left">
                 <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">Need a custom financial projection?</h2>
                 <p className="text-blue-100 text-lg font-medium leading-relaxed mb-8 italic">
                   "We don't just provide generic templates. We build custom CMA data and project reports for bank loans tailored to your specific business model."
                 </p>
                 <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                    {['CMA Data', 'DPR Preparation', 'Pitch Decks'].map(tag => (
                      <span key={tag} className="px-4 py-2 bg-white/10 rounded-xl text-xs font-black uppercase tracking-widest border border-white/10">{tag}</span>
                    ))}
                 </div>
              </div>
              <a 
                href={getWhatsAppLink("Hi! I saw the custom financial projection banner on your site. I'm looking for a custom CMA Data report and Project Report for a bank loan. Can you assist?")}
                target="_blank"
                rel="noopener noreferrer"
                className="px-12 py-6 bg-white text-blue-600 font-black rounded-3xl uppercase tracking-widest shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3 whitespace-nowrap text-center"
              >
                Request Custom Resource <ExternalLink className="w-5 h-5" />
              </a>
           </div>
           
           {/* Abstract Shapes */}
           <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/10 rounded-full blur-2xl -ml-20 -mb-20"></div>
        </div>
      </div>
    </div>
  );
};

export default Resources;
