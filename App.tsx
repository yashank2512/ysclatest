
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HeroServices from './components/HeroServices';
import Services from './components/Services';
import Contact from './components/Contact';
import Blog from './components/Blog';
import Resources from './components/Resources';
import FounderAbout from './components/FounderAbout';
import { COMPANY_NAME, FOUNDER, getWhatsAppLink } from './constants';
import { MessageSquare, Quote, Zap, ChevronRight } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  // Define which IDs are on the Home page
  const HOME_SECTION_IDS = ['tech-services', 'services', 'about', 'contact'];

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      
      if (!hash || hash === 'home') {
        setCurrentPage('home');
        if (currentPage !== 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (HOME_SECTION_IDS.includes(hash)) {
        if (currentPage !== 'home') {
          setCurrentPage('home');
          // Wait for mount then scroll
          requestAnimationFrame(() => {
            setTimeout(() => {
              const el = document.getElementById(hash);
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 50);
          });
        } else {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        setCurrentPage(hash);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Check hash on mount
    handleHashChange();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [currentPage]);

  const navigateTo = (page: string) => {
    // If we're already on that hash, just re-trigger the scroll logic manually
    if (window.location.hash === `#${page}`) {
      const el = document.getElementById(page);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = page;
    }
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'about-page':
      case 'about':
        return <FounderAbout />;
      case 'insights':
        return <Blog />;
      case 'resources':
        return <Resources />;
      case 'contact-page':
        return (
          <div className="pt-24 pb-12">
            <Contact />
          </div>
        );
      case 'home':
      default:
        return (
          <>
            <Hero />
            
            {/* Philosophical Anchor Section */}
            <section id="about" className="py-24 md:py-40 bg-white text-slate-950 rounded-[2.5rem] md:rounded-[6rem] mx-4 md:mx-10 overflow-hidden shadow-2xl relative">
              <div className="absolute top-0 right-0 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-blue-50 opacity-50 blur-[100px] md:blur-[150px] rounded-full -mr-[200px] md:-mr-[400px] -mt-[200px] md:-mt-[400px]"></div>
              
              <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
                <div className="flex flex-col items-center text-center mb-16 md:mb-24">
                  <div className="inline-flex items-center gap-3 bg-blue-100/80 px-5 py-2 rounded-full mb-8 md:mb-10 border border-blue-200">
                    <Zap className="w-4 h-4 text-blue-600" />
                    <span className="text-[10px] font-black uppercase text-blue-600 tracking-[0.4em]">The Core Thesis</span>
                  </div>
                  
                  <h2 className="text-4xl md:text-9xl font-black mb-8 md:mb-12 tracking-tighter leading-[0.9] uppercase">
                    Execution <br />
                    <span className="text-blue-600 italic">Redefined.</span>
                  </h2>
                  
                  <p className="text-lg md:text-3xl text-slate-600 font-medium mb-12 md:mb-16 leading-relaxed max-w-3xl">
                    Traditional firms file reports. We architect growth. By unifying compliance automation with strategic advisory, we empower founders to ignore the noise and build the future.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 w-full mb-16 md:mb-24">
                     {[
                       { label: '24/7 Support', title: 'ALWAYS ON', desc: 'Real-time compliance monitoring.', link: "Hi! I need your 'Always On' support for my startup. Can we discuss your 24/7 compliance packages?" },
                       { label: 'Hyper-Fast', title: 'VELOCITY', desc: 'Zero-lag registration engines.', link: "Hello! I'm looking for a quick turnaround for my registration/filing. How fast can Your Startup CA deliver results?" },
                       { label: 'Tech Native', title: 'DIGITAL', desc: 'Futuristic automation stacks.', link: "Hey! I'm interested in your digital-first tech solutions. I want to automate my business compliance. Please guide me." }
                     ].map((item, i) => (
                       <a 
                         key={i}
                         href={getWhatsAppLink(item.link)}
                         target="_blank"
                         rel="noopener noreferrer"
                         className="p-8 md:p-10 bg-slate-50 rounded-[2rem] md:rounded-[3rem] border border-slate-200 group hover:bg-blue-600 hover:scale-[1.02] transition-all duration-500 text-left shadow-sm"
                       >
                         <span className="text-[9px] font-black text-slate-400 group-hover:text-blue-200 uppercase tracking-widest mb-2 block">{item.label}</span>
                         <div className="text-2xl md:text-4xl font-black text-slate-900 group-hover:text-white mb-3 tracking-tighter">{item.title}</div>
                         <p className="text-[10px] md:text-sm text-slate-500 group-hover:text-white/80 font-bold uppercase tracking-widest leading-tight">{item.desc}</p>
                       </a>
                     ))}
                  </div>

                  {/* Founder Profile Teaser */}
                  <div 
                    onClick={() => navigateTo('about')}
                    className="w-full max-w-4xl p-8 md:p-12 bg-slate-950 rounded-[2rem] md:rounded-[4rem] text-left shadow-3xl overflow-hidden group cursor-pointer relative"
                  >
                     <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-12">
                       <div className="flex-1">
                         <p className="text-xl md:text-4xl font-black text-white leading-tight mb-8 tracking-tight italic">
                           "Compliance isn't a checkbox. It's the strategic floor upon which you build your empire."
                         </p>
                         <div className="flex items-center gap-4">
                            <div className="w-12 md:w-16 h-1 bg-blue-500"></div>
                            <div className="flex flex-col">
                               <span className="text-base md:text-lg font-black text-white tracking-tight">{FOUNDER}</span>
                               <span className="text-[9px] font-black uppercase tracking-[0.4em] text-blue-500">Managing Director</span>
                            </div>
                         </div>
                       </div>
                       <div className="flex items-center gap-2 text-white/40 group-hover:text-white transition-all text-[10px] font-black uppercase tracking-[0.3em] whitespace-nowrap">
                          Explore Vision <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                       </div>
                     </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Kinetic Marquee */}
            <div className="py-12 md:py-20 border-y border-white/5 overflow-hidden bg-slate-950">
              <div className="flex whitespace-nowrap gap-10 md:gap-20 text-slate-900 font-black text-4xl md:text-9xl opacity-30 select-none animate-marquee uppercase tracking-tighter">
                <span>INCUBATE • AUTOMATE • DOMINATE • INCUBATE • AUTOMATE • DOMINATE •</span>
                <span>INCUBATE • AUTOMATE • DOMINATE • INCUBATE • AUTOMATE • DOMINATE •</span>
              </div>
            </div>

            <HeroServices />
            <Services />
            
            {/* Testimonials - Immersive Design */}
            <section className="py-24 md:py-40 relative overflow-hidden bg-slate-950">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] md:h-[1000px] bg-indigo-600/5 blur-[120px] md:blur-[180px] pointer-events-none rounded-full"></div>
               <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                  <div className="text-center mb-16 md:mb-24">
                     <h2 className="text-4xl md:text-8xl font-black text-white mb-6 tracking-tighter uppercase italic leading-[0.9]">
                        Validated by <br /> <span className="text-indigo-400">Innovators.</span>
                     </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
                    {[
                      {
                        name: "Startup Founder",
                        text: "Your Startup CA provided emergency support when our accountant left suddenly. They saved us from massive penalties.",
                        tag: "Emergency Support"
                      },
                      {
                        name: "Udaipur Restaurateur",
                        text: "Handled our complex TDS liability and GST audits perfectly. Their AR Menu service also boosted our sales!",
                        tag: "Tax & Tech"
                      },
                      {
                        name: "Tech Entrepreneur",
                        text: "The tech integration (WhatsApp automation) combined with CA services is a game changer for my firm.",
                        tag: "Tech-First CA"
                      }
                    ].map((t, i) => (
                      <a 
                        key={i} 
                        href={getWhatsAppLink(`Hi! I read the testimonial from a ${t.name} about '${t.tag}'. I'm facing a similar situation.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-card p-8 md:p-12 rounded-[2.5rem] md:rounded-[4rem] border-white/5 relative group hover:bg-white/[0.08] transition-all duration-500 block"
                      >
                        <div className="inline-block px-4 py-1.5 bg-indigo-600/10 text-indigo-400 text-[9px] font-black uppercase rounded-full mb-8 tracking-widest border border-indigo-500/20">
                          {t.tag}
                        </div>
                        <p className="text-base md:text-xl text-slate-300 font-medium mb-10 leading-relaxed italic">"{t.text}"</p>
                        <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-indigo-400 font-black text-[10px]">
                              {t.name.charAt(0)}
                           </div>
                           <p className="font-black text-white text-[10px] md:text-xs uppercase tracking-widest">— {t.name}</p>
                        </div>
                      </a>
                    ))}
                  </div>
               </div>
            </section>

            <Contact />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen selection:bg-blue-600 selection:text-white bg-slate-950">
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 z-[100] transition-all duration-300" 
        style={{ width: `${scrollProgress}%` }}
      />
      
      <Header onNavigate={navigateTo} activePage={currentPage} />
      
      <main className="transition-all duration-500">
        {renderContent()}
      </main>

      {/* Floating Action */}
      <a 
        href={getWhatsAppLink("Hi! I'm on your website and need some quick professional guidance.")}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[60] bg-blue-600 text-white p-4 md:p-6 rounded-2xl md:rounded-[2rem] shadow-3xl shadow-blue-600/40 hover:scale-110 active:scale-95 transition-all flex items-center gap-4 group overflow-hidden"
      >
        <MessageSquare className="w-6 h-6 relative z-10" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-[200px] transition-all duration-700 font-black uppercase text-[10px] tracking-[0.3em] whitespace-nowrap relative z-10">
          Open Comms
        </span>
        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
      </a>

      <footer className="py-20 md:py-32 border-t border-white/5 bg-slate-950 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-[300px] md:h-[500px] bg-blue-600/5 blur-[120px] pointer-events-none rounded-full translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-20 mb-16 md:mb-24">
            <div className="col-span-1 md:col-span-2">
               <h3 className="text-3xl md:text-4xl font-black text-white mb-8 tracking-tighter uppercase">{COMPANY_NAME}</h3>
               <p className="text-slate-500 max-w-sm text-base md:text-lg font-medium leading-relaxed">
                 Udaipur's premier growth engine for the next generation of Indian founders. Statutory precision meets high-velocity technology.
               </p>
               <div className="mt-8 flex gap-4">
                  {['IG', 'LI', 'TW', 'WA'].map(social => (
                    <a key={social} href="#" className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[9px] font-black hover:bg-white hover:text-slate-950 transition-all">{social}</a>
                  ))}
               </div>
            </div>
            <div>
               <h4 className="font-black text-white mb-8 uppercase text-[10px] tracking-[0.5em] text-blue-500">Navigation</h4>
               <ul className="space-y-4">
                 {['Home', 'Founder', 'Insights', 'Resources', 'Contact'].map(link => (
                   <li key={link}>
                     <button 
                       onClick={() => navigateTo(link === 'Founder' ? 'about' : link.toLowerCase())}
                       className="text-slate-400 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest text-left"
                     >
                        {link}
                     </button>
                   </li>
                 ))}
               </ul>
            </div>
            <div>
               <h4 className="font-black text-white mb-8 uppercase text-[10px] tracking-[0.5em] text-pink-500">Operations</h4>
               <ul className="space-y-4">
                 <li><a href={getWhatsAppLink("Hello! I'd like to connect.")} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest">WhatsApp Direct</a></li>
                 <li><button onClick={() => navigateTo('tech-services')} className="text-slate-400 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest text-left">Tech Modules</button></li>
                 <li><button onClick={() => navigateTo('services')} className="text-slate-400 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest text-left">Compliance Hub</button></li>
               </ul>
            </div>
          </div>
          <div className="pt-12 md:pt-20 border-t border-white/5 text-center">
            <p className="text-slate-700 text-[8px] md:text-[10px] font-black uppercase tracking-[0.5em]">
              © {new Date().getFullYear()} {COMPANY_NAME} • RAJASTHAN, INDIA • ARCHITECTED BY {FOUNDER}
            </p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .shadow-3xl {
          box-shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.5);
        }
        @media (max-width: 768px) {
           .animate-marquee {
              animation-duration: 20s;
           }
        }
      `}</style>
    </div>
  );
};

export default App;
