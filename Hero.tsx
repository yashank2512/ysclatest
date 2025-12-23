
import React, { useState, useEffect, useRef } from 'react';
import { ArrowDown, TrendingUp, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import { TAGLINE, FOUNDER, getWhatsAppLink } from '../constants';

const Hero: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - left) / width) * 2 - 1;
      const y = ((e.clientY - top) / height) * 2 - 1;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleExploreTech = () => {
    const el = document.getElementById('tech-services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Mesh Gradient Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute -top-[20%] -left-[10%] w-[80%] h-[80%] rounded-full opacity-30 mix-blend-screen transition-transform duration-[3s] ease-out blur-[120px]"
          style={{
            background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)',
            transform: `translate(${mousePos.x * 40}px, ${mousePos.y * 40}px)`,
          }}
        ></div>
        <div 
          className="absolute -bottom-[20%] -right-[10%] w-[80%] h-[80%] rounded-full opacity-20 mix-blend-screen transition-transform duration-[4s] ease-out blur-[120px]"
          style={{
            background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)',
            transform: `translate(${mousePos.x * -60}px, ${mousePos.y * -60}px)`,
          }}
        ></div>
        <div 
          className="absolute top-[30%] left-[40%] w-[40%] h-[40%] rounded-full opacity-10 mix-blend-screen transition-transform duration-[5s] ease-out blur-[120px]"
          style={{
            background: 'radial-gradient(circle, #f472b6 0%, transparent 70%)',
            transform: `translate(${mousePos.x * 20}px, ${mousePos.y * -20}px)`,
          }}
        ></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      ></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-6 py-2.5 rounded-full mb-10 backdrop-blur-md hover:bg-white/10 hover:border-blue-500/30 transition-all duration-700 cursor-default group transform hover:-translate-y-1">
          <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
          <span className="text-xs font-black text-slate-300 tracking-[0.3em] uppercase">Udaipur's Growth Engine</span>
        </div>
        
        <h1 className="text-7xl md:text-9xl lg:text-[160px] font-black leading-[0.85] mb-10 tracking-tighter text-white animate-reveal">
          Scale <br /> 
          <span className="text-gradient">Limitless.</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg md:text-2xl text-slate-400 mb-14 font-medium leading-relaxed animate-fade-in-delayed">
          {TAGLINE}. We integrate high-velocity technology with statutory precision for India's boldest startups.
          Lead by <span className="text-white font-bold decoration-blue-500/50 underline-offset-4 decoration-2 underline">{FOUNDER}</span>.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in-delayed-2">
          <a 
            href={getWhatsAppLink("Hi Your Startup CA! I'm ready to start my journey. I need professional help with my startup's financial compliance and growth strategy.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-12 py-6 bg-white text-slate-950 font-black rounded-[2rem] overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(255,255,255,0.1)]"
          >
            <span className="relative z-10">Begin Execution</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </a>
          <button 
            onClick={handleExploreTech}
            className="px-12 py-6 bg-white/5 border border-white/10 text-white font-black rounded-[2rem] backdrop-blur-md hover:bg-white/10 hover:border-white/30 transition-all active:scale-95 group flex items-center gap-3"
          >
            Explore Tech
            <Zap className="w-4 h-4 text-blue-400 group-hover:scale-125 transition-transform" />
          </button>
        </div>

        <div className="mt-24 flex flex-wrap justify-center items-center gap-12 text-slate-500 text-[10px] font-black uppercase tracking-[0.5em] animate-fade-in-delayed-3">
          <div className="flex items-center gap-4 hover:text-blue-400 transition-colors cursor-default group">
            <ShieldCheck className="w-5 h-5 text-blue-500/50 group-hover:text-blue-400 transition-all" />
            <span>Statutory Vault</span>
          </div>
          <div className="flex items-center gap-4 hover:text-pink-400 transition-colors cursor-default group">
            <TrendingUp className="w-5 h-5 text-pink-500/50 group-hover:text-pink-400 transition-all" />
            <span>Wealth Vector</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-slate-500 flex flex-col items-center gap-4 animate-bounce opacity-40">
        <ArrowDown className="w-5 h-5" />
      </div>

      <style>{`
        @keyframes reveal {
          from { opacity: 0; transform: translateY(60px) scale(0.9); filter: blur(10px); }
          to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        }
        .animate-reveal {
          animation: reveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-fade-in-delayed {
          animation: reveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards;
          opacity: 0;
        }
        .animate-fade-in-delayed-2 {
          animation: reveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards;
          opacity: 0;
        }
        .animate-fade-in-delayed-3 {
          animation: reveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.6s forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
};

export default Hero;
