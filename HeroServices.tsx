
import React, { useRef, useState } from 'react';
import { HERO_SERVICES, getWhatsAppLink, COMPANY_NAME } from '../constants';
import { Sparkles, ArrowUpRight, QrCode, Zap, Nfc, Smartphone, CreditCard, Hand, Wifi, Utensils, ScanLine } from 'lucide-react';

interface ServiceCardProps {
  service: typeof HERO_SERVICES[0];
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const [glare, setGlare] = useState({ x: 0, y: 0, opacity: 0 });
  const cardRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    // Only apply glare effect on larger screens to save mobile processing power
    if (!cardRef.current || window.innerWidth < 768) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    setGlare({ x, y, opacity: 0.15 });
  };

  const handleMouseLeave = () => setGlare({ ...glare, opacity: 0 });

  const Icon = service.icon;

  return (
    <a 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      href={getWhatsAppLink(service.whatsappMsg)}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-card relative p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] group hover:bg-white/[0.07] transition-all duration-500 border-white/5 block hover:-translate-y-2 overflow-hidden"
    >
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 hidden md:block"
        style={{
          background: `radial-gradient(circle at ${glare.x}px ${glare.y}px, rgba(255,255,255,1) 0%, transparent 40%)`,
          opacity: glare.opacity,
        }}
      />

      <div className={`mb-6 p-4 md:p-5 inline-block bg-slate-950 rounded-2xl group-hover:bg-blue-600 transition-all duration-500 ${service.color}`}>
        <Icon size={24} className="md:w-8 md:h-8" />
      </div>
      <h3 className="text-lg md:text-2xl font-black text-white mb-3 flex items-center justify-between tracking-tight">
        {service.title}
        <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 opacity-0 group-hover:opacity-100 transition-all text-blue-400" />
      </h3>
      <p className="text-slate-500 text-xs md:text-sm leading-relaxed font-medium">
        {service.description}
      </p>

      <div className="mt-6 pt-6 border-t border-white/5 opacity-40 md:opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-blue-500">Initialize Module</span>
      </div>
    </a>
  );
};

const HeroServices: React.FC = () => {
  return (
    <section id="tech-services" className="py-16 md:py-32 relative overflow-hidden bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <div className="mb-12 md:mb-20 text-center md:text-left">
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
            <Zap className="w-4 h-4 text-blue-400" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400">The Modern Edge</span>
          </div>
          <h2 className="text-4xl md:text-7xl font-black text-white mb-6 tracking-tighter leading-tight">
            Next-Gen <br /> 
            <span className="text-gradient">Hero Systems</span>
          </h2>
          <p className="text-slate-400 text-base md:text-xl max-w-2xl leading-relaxed font-medium mx-auto md:mx-0">
            We don't just maintain books; we engineer growth platforms. Deploy our proprietary tech stack to dominate your niche.
          </p>
        </div>

        {/* 1. NFC Smart Ecosystem (TOP) */}
        <div className="relative group overflow-hidden rounded-[2.5rem] md:rounded-[4rem] bg-gradient-to-br from-pink-900/20 via-slate-950 to-purple-900/20 border border-white/10 p-6 md:p-20 mb-6 md:mb-12">
          <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-pink-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-20 items-center relative z-10">
            <div className="order-2 lg:order-1 relative flex items-center justify-center min-h-[280px] md:min-h-[400px]">
               <div className="relative w-full max-w-[280px] md:max-w-sm">
                  {/* Card Base */}
                  <div className="relative z-20 w-full aspect-[1.6/1] bg-gradient-to-br from-slate-900 to-black rounded-2xl border border-white/20 shadow-2xl p-6 md:p-8 overflow-hidden">
                     <div className="flex justify-between items-start mb-8 md:mb-12">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-pink-500/20 rounded-xl flex items-center justify-center border border-pink-500/30">
                           <Nfc className="text-pink-400 w-6 h-6 md:w-7 md:h-7" />
                        </div>
                        <div className="text-right">
                           <p className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-1">Status</p>
                           <div className="flex items-center gap-2 justify-end">
                              <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                              <span className="text-[8px] md:text-[10px] font-black uppercase text-green-500">Live</span>
                           </div>
                        </div>
                     </div>
                     <div>
                        <h4 className="text-lg md:text-2xl font-black text-white mb-1 tracking-tight">{COMPANY_NAME}</h4>
                        <p className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] text-pink-500">Smart Asset Protocol</p>
                     </div>
                     <div className="absolute bottom-6 md:bottom-8 right-6 md:right-8 opacity-20">
                        <Wifi className="w-8 h-8 md:w-10 md:h-10 text-white rotate-90" />
                     </div>
                  </div>

                  {/* Phone Mockup - Static on mobile, slight tilt on desktop */}
                  <div className="absolute -top-10 -right-4 md:-top-20 md:-right-12 w-28 h-56 md:w-44 md:h-80 bg-slate-900 rounded-[1.8rem] md:rounded-[3rem] border-4 md:border-8 border-slate-800 shadow-3xl z-30">
                     <div className="h-full w-full bg-slate-950 rounded-[1.5rem] md:rounded-[2.5rem] flex flex-col items-center justify-center p-4 text-center">
                        <div className="w-10 h-10 md:w-16 md:h-16 bg-pink-500/10 rounded-full flex items-center justify-center mb-4 md:mb-6 border border-pink-500/20">
                           <Smartphone className="w-5 h-5 md:w-8 md:h-8 text-pink-500" />
                        </div>
                        <div className="space-y-1.5 md:space-y-2 mb-4 md:mb-6 w-full">
                           <div className="h-1 w-12 md:w-16 bg-white/10 rounded-full mx-auto"></div>
                           <div className="h-1 w-16 md:w-24 bg-white/5 rounded-full mx-auto"></div>
                        </div>
                        <div className="px-2 py-1.5 md:px-4 md:py-2 bg-pink-500 text-white font-black text-[7px] md:text-[10px] uppercase rounded-lg">
                           Confirmed
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 mb-6">
                <Nfc className="w-4 h-4 text-pink-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-pink-400">Tactile Tech</span>
              </div>
              <h3 className="text-3xl md:text-7xl font-black text-white mb-6 leading-tight tracking-tighter">
                NFC Smart <br className="hidden md:block" />
                <span className="text-pink-400 italic">Ecosystem.</span>
              </h3>
              <p className="text-slate-400 text-sm md:text-xl mb-8 leading-relaxed max-w-xl font-medium">
                Instant digital action through physical touch. We design and deploy contactless business infrastructure.
              </p>
              
              <div className="space-y-4 md:space-y-6 mb-8">
                {[
                  { icon: CreditCard, title: "Tap-to-Pay", desc: "Digital checkout triggers for physical retail." },
                  { icon: Utensils, title: "AR Direct Launch", desc: "Launch photorealistic catalogs via tap." },
                  { icon: Hand, title: "Lead Protocol", desc: "One-tap profile sharing for founders." }
                ].map((useCase, i) => (
                  <div key={i} className="flex gap-4 items-start p-4 md:p-6 rounded-2xl bg-white/5 border border-white/5 group/usecase hover:border-pink-500/30 transition-all">
                    <div className="p-2.5 bg-pink-500/10 rounded-xl text-pink-400">
                      <useCase.icon size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm md:text-lg font-black text-white mb-1 tracking-tight">{useCase.title}</h4>
                      <p className="text-slate-500 text-[10px] md:text-sm leading-relaxed font-medium">{useCase.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a 
                href={getWhatsAppLink("Hello! I want to deploy NFC Smart solutions for my business.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 w-full md:w-auto px-10 py-5 bg-pink-600 hover:bg-pink-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-pink-600/20"
              >
                Deploy Assets <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* 2. Visual Immersion AR (FOLLOWS TOP) */}
        <div className="relative group overflow-hidden rounded-[2.5rem] md:rounded-[4rem] bg-slate-900 border border-white/10 p-6 md:p-20 mb-12 md:mb-24">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-indigo-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-20 items-center relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">Immersion Engine</span>
              </div>
              <h3 className="text-3xl md:text-7xl font-black text-white mb-6 leading-tight tracking-tighter">
                AR Visual <br className="hidden md:block" />
                <span className="text-indigo-400 italic">Immersion.</span>
              </h3>
              <p className="text-slate-400 text-sm md:text-xl mb-8 leading-relaxed max-w-xl font-medium">
                Transform physical assets into interactive 3D marvels. Customers explore photorealistic models in real-time.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-8">
                {[
                  "3D Product Interaction",
                  "Nutrition Visualization",
                  "Direct Digital Ordering",
                  "Branded AR Filters"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-300 bg-white/5 p-3 md:p-4 rounded-xl md:rounded-2xl border border-white/5">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0"></div>
                    <span className="text-[9px] md:text-[11px] font-black uppercase tracking-widest">{feature}</span>
                  </div>
                ))}
              </div>

              <a 
                href={getWhatsAppLink("Hello! I want to setup an AR experience for my startup/restaurant.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 w-full md:w-auto px-10 py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-indigo-600/20"
              >
                Request AR Demo <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>

            <div className="relative">
               <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 bg-slate-950">
                  <img 
                    src="https://images.unsplash.com/photo-1550966841-3ee7adac1661?auto=format&fit=crop&q=80&w=1000" 
                    alt="Physical Table" 
                    className="w-full h-full object-cover opacity-30 grayscale"
                  />
                  
                  <div className="absolute inset-0 flex items-center justify-center p-6 md:p-12">
                     <div className="relative w-full max-w-[200px] md:max-w-[260px] aspect-[9/19] bg-slate-900 rounded-[2.2rem] md:rounded-[3rem] border-4 md:border-[8px] border-slate-800 shadow-3xl overflow-hidden">
                        <div className="absolute inset-0 bg-slate-950 flex flex-col">
                           <div className="relative h-2/3 overflow-hidden">
                              <img 
                                src="https://images.unsplash.com/photo-1550966841-3ee7adac1661?auto=format&fit=crop&q=80&w=600" 
                                alt="AR Feed" 
                                className="w-full h-full object-cover opacity-50"
                              />
                              <div className="absolute inset-0 flex items-center justify-center">
                                 <div className="relative">
                                    <div className="absolute -inset-6 bg-indigo-500/20 blur-xl rounded-full"></div>
                                    <img 
                                      src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=300" 
                                      alt="3D Overlay" 
                                      className="w-20 h-20 md:w-36 md:h-36 object-cover rounded-full border-2 border-white/30 shadow-2xl relative z-10 transform -rotate-3"
                                    />
                                 </div>
                              </div>
                              <div className="absolute inset-0 border-2 border-indigo-500/10 rounded-xl m-3 flex items-center justify-center">
                                 <ScanLine className="w-6 h-6 text-indigo-400 opacity-30" />
                              </div>
                           </div>
                           <div className="flex-1 bg-slate-900/95 backdrop-blur-md p-3 md:p-4 flex flex-col justify-between">
                              <div>
                                 <h4 className="text-white font-black text-[9px] md:text-xs uppercase tracking-widest mb-1">AR Active Display</h4>
                                 <div className="flex gap-1">
                                    {[1,2,3,4,5].map(s => <div key={s} className="w-1 h-1 bg-indigo-400 rounded-full"></div>)}
                                 </div>
                              </div>
                              <div className="w-full bg-indigo-600/50 text-white text-[7px] md:text-[8px] font-black py-2 rounded-lg uppercase tracking-widest text-center">Interactive Mode</div>
                           </div>
                        </div>
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 md:w-20 h-4 bg-slate-800 rounded-b-2xl"></div>
                     </div>
                  </div>

                  <div className="absolute bottom-4 right-4 md:bottom-10 md:right-10 bg-white p-2.5 md:p-4 rounded-xl shadow-2xl flex flex-col items-center">
                     <QrCode size={24} className="text-slate-900 md:w-8 md:h-8" />
                     <p className="text-[6px] md:text-[8px] font-black text-slate-900 mt-1 uppercase tracking-tighter">AR Trigger</p>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* 3. Service Grid (REST) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {HERO_SERVICES.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroServices;
