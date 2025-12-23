
import React, { useState, useEffect } from 'react';
import { Menu, X, Rocket, ArrowRight } from 'lucide-react';
import { NAV_ITEMS, COMPANY_NAME, getWhatsAppLink } from '../constants';

interface HeaderProps {
  onNavigate: (page: string) => void;
  activePage: string;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, activePage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    onNavigate(href);
    setIsOpen(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      scrolled 
      ? 'bg-slate-950/90 backdrop-blur-xl border-b border-white/5 py-4' 
      : 'bg-transparent py-8'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div 
            className="flex items-center gap-3 group cursor-pointer"
            onClick={() => handleNavClick('home')}
          >
            <div className="bg-blue-600 p-2 rounded-xl group-hover:rotate-12 transition-transform duration-500 shadow-lg shadow-blue-600/30">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-xl tracking-tighter text-white leading-none">{COMPANY_NAME}</span>
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-blue-500 mt-1">Growth Partner</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-10">
            {NAV_ITEMS.map((item) => (
              <button 
                key={item.label} 
                onClick={() => handleNavClick(item.href)}
                className={`text-xs font-black uppercase tracking-widest transition-all relative group ${
                  activePage === item.href ? 'text-blue-500' : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-blue-600 transition-all ${
                  activePage === item.href ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </button>
            ))}
            <a 
              href={getWhatsAppLink("Hello! I want to consult with Your Startup CA regarding my business growth and compliance needs.")} 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white text-slate-950 px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/10"
            >
              Consult <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <button 
            className="md:hidden p-2 text-slate-300 bg-white/5 rounded-xl border border-white/10" 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden absolute top-full left-0 w-full transition-all duration-500 overflow-hidden ${
        isOpen ? 'max-h-[500px] border-b border-white/10' : 'max-h-0'
      } bg-slate-950/98 backdrop-blur-2xl`}>
        <div className="p-8 space-y-6">
          {NAV_ITEMS.map((item) => (
            <button 
              key={item.label} 
              onClick={() => handleNavClick(item.href)}
              className={`block w-full text-left text-xl font-black transition-colors ${
                activePage === item.href ? 'text-blue-500' : 'text-slate-300 hover:text-blue-500'
              }`}
            >
              {item.label}
            </button>
          ))}
          <a 
            href={getWhatsAppLink("Hello! I'm reaching out from your mobile website. I need some expert advice on my startup's finances.")}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-blue-600 text-center text-white py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-blue-600/20"
          >
            Get Expert Advice
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Header;
