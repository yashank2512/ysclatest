
import React, { useState } from 'react';
import { FOUNDER, FOUNDER_ACCOLADES, CERTIFICATES, getWhatsAppLink } from '../constants';
import { Quote, ExternalLink, X, Search, CheckCircle } from 'lucide-react';

const FounderAbout: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<null | typeof CERTIFICATES[0]>(null);

  return (
    <div className="pt-32 pb-24 bg-slate-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Introduction */}
        <div className="relative mb-32">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8">
                <span className="text-xs font-black uppercase tracking-widest text-blue-400">The Visionary Founder</span>
              </div>
              <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-none">
                {FOUNDER}
              </h1>
              <p className="text-xl text-slate-400 font-medium mb-10 leading-relaxed max-w-xl">
                A modern Chartered Accountant bridging the gap between traditional auditing and cutting-edge financial technology. From National-level Chess strategy to Data Science analytics, I bring a unique multi-disciplinary approach to startup growth.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a 
                  href={getWhatsAppLink(`Hi CA Yashank Rajawat, I just read your profile. I'd like to directly connect with you for professional advice regarding my startup.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-white text-slate-950 font-black rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
                >
                  Direct Connect <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <div className="relative p-12 bg-white rounded-[4rem] text-slate-950 shadow-2xl overflow-hidden group">
                <Quote className="absolute -top-4 -left-4 w-48 h-48 text-slate-100 -rotate-12" />
                <div className="relative z-10">
                  <p className="text-3xl md:text-4xl font-black leading-tight mb-10 italic">
                    "I don't just see numbers on a balance sheet; I see a strategic board where every compliance move dictates your growth trajectory."
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-1 bg-blue-600"></div>
                    <p className="text-sm font-black uppercase tracking-[0.3em] text-blue-600">
                      CA Yashank Rajawat
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Accolades Grid */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tighter uppercase">Distinctions & <span className="text-blue-500 italic">Strategy</span></h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">A track record of excellence beyond accountancy</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FOUNDER_ACCOLADES.map((item, i) => {
              const Icon = item.icon;
              return (
                <a 
                  key={i} 
                  href={getWhatsAppLink(`Hi! I'm impressed by your achievement as ${item.label}. I'm looking for a strategic partner like you for my financial planning.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card p-10 rounded-[3rem] border-white/5 group hover:border-blue-500/30 transition-all duration-500 block"
                >
                  <div className="p-4 bg-slate-900 rounded-2xl inline-block mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                     <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{item.label}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-medium">
                    {item.description}
                  </p>
                </a>
              );
            })}
          </div>
        </div>

        {/* Professional Certificates Visual Gallery */}
        <div className="mb-24">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tighter uppercase">Certifications</h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Verified credentials in Tech, Data & Finance</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {CERTIFICATES.map((cert, i) => (
              <div 
                key={i} 
                onClick={() => setSelectedCert(cert)}
                className="group relative cursor-pointer overflow-hidden rounded-[2.5rem] bg-slate-900 border border-white/5 hover:border-blue-500/50 transition-all duration-500 shadow-xl"
              >
                {/* Image Container */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={cert.image} 
                    alt={cert.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80"></div>
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 w-full p-8 pt-0">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle className="w-4 h-4 text-blue-500" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{cert.issuer}</span>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-blue-400 transition-colors">{cert.title}</h4>
                  <p className="text-slate-500 text-xs font-medium italic mb-4">{cert.skills}</p>
                  
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase text-blue-500 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                    <Search className="w-3 h-3" /> View Credential
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Full Image Modal */}
        {selectedCert && (
          <div 
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-10 backdrop-blur-2xl bg-slate-950/80 transition-all"
            onClick={() => setSelectedCert(null)}
          >
            <button 
              className="absolute top-10 right-10 p-4 bg-white/10 rounded-full text-white hover:bg-white/20 transition-all"
              onClick={() => setSelectedCert(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <div 
              className="relative max-w-5xl w-full bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl border border-white/10 animate-scale-in"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedCert.image} 
                alt={selectedCert.title} 
                className="w-full h-auto object-contain max-h-[80vh]"
              />
              <div className="p-10 bg-slate-900 border-t border-white/5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-blue-500 mb-2">{selectedCert.issuer}</p>
                    <h2 className="text-3xl font-black text-white">{selectedCert.title}</h2>
                    <p className="text-slate-500 mt-2 italic">Skills covered: {selectedCert.skills}</p>
                  </div>
                  <a 
                    href={getWhatsAppLink(`Hi! I was looking at your ${selectedCert.title} credential. I'm impressed with your multi-disciplinary background. Can we discuss how your skills can help my business?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 bg-blue-600 text-white font-black rounded-2xl flex items-center gap-2 hover:bg-blue-700 transition-all self-start md:self-center"
                  >
                    Discuss Credentials <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Closing CTA */}
        <div className="relative rounded-[4rem] overflow-hidden bg-white p-12 md:p-20 text-slate-950 text-center shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-none">
              Work with a <span className="text-blue-600">Partner</span>, <br />Not just a vendor.
            </h2>
            <p className="text-lg text-slate-600 font-medium mb-12">
              CA Yashank Rajawat combines statutory expertise with entrepreneurial empathy. Let's build your vision together.
            </p>
            <a 
              href={getWhatsAppLink(`Hello CA Yashank, I'd like to book a Strategy Call with you to discuss my startup's growth and compliance roadmaps.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-12 py-6 bg-slate-950 text-white font-black rounded-3xl uppercase tracking-widest shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 w-full sm:w-auto mx-auto"
            >
              Book a Strategy Call <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-in {
          animation: scaleIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default FounderAbout;
