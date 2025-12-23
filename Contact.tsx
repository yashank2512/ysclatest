
import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { PHONE_NUMBER, WHATSAPP_LINK } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl font-black text-white mb-8">Ready to <span className="text-gradient">Scale?</span></h2>
            <p className="text-slate-400 text-lg mb-12">
              Based in Udaipur, Rajasthan. We're available 24/7 for all your business emergencies and growth planning needs.
            </p>

            <div className="space-y-8">
              <a 
                href="https://maps.google.com/?q=Shreeji+Vihar+Colony,+Plot+No+60,+Sector+4,+Hiran+Magri,+Udaipur,+Rajasthan+313001"
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-6 items-start group cursor-pointer"
              >
                <div className="p-4 bg-white/5 rounded-2xl text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">Visit Us</h4>
                  <p className="text-slate-400">Shreeji Vihar Colony, Plot No 60, Sector 4,<br />Hiran Magri, Udaipur, Rajasthan 313001</p>
                </div>
              </a>

              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-6 items-start group cursor-pointer"
              >
                <div className="p-4 bg-white/5 rounded-2xl text-green-400 group-hover:bg-green-600 group-hover:text-white transition-all duration-300">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">Call or WhatsApp</h4>
                  <p className="text-slate-400">+91 {PHONE_NUMBER}</p>
                </div>
              </a>

              <a 
                href="mailto:yourstartupca@gmail.com"
                className="flex gap-6 items-start group cursor-pointer"
              >
                <div className="p-4 bg-white/5 rounded-2xl text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">Email</h4>
                  <p className="text-slate-400">yourstartupca@gmail.com</p>
                </div>
              </a>

              <div className="flex gap-6 items-start group">
                <div className="p-4 bg-white/5 rounded-2xl text-yellow-400 group-hover:bg-yellow-600 group-hover:text-white transition-all duration-300">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">Availability</h4>
                  <p className="text-slate-400 font-semibold text-green-500">Open 24 Hours</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-10 rounded-[3rem] border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <MessageCircle size={200} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-8">Direct Consultant Channel</h3>
            <div className="space-y-6 relative z-10">
              <p className="text-slate-400 mb-8 leading-relaxed font-medium">
                Skip the formalities. Our digital-first approach means you can get your complex tax or tech answers on WhatsApp instantly.
              </p>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-6 bg-green-600 hover:bg-green-700 text-white font-black text-xl rounded-2xl shadow-xl shadow-green-500/20 transition-all hover:scale-[1.02] active:scale-95"
              >
                <MessageCircle className="w-8 h-8" />
                CHAT ON WHATSAPP
              </a>
              <div className="text-center pt-6 flex items-center justify-center gap-4">
                 <div className="h-px flex-1 bg-white/5"></div>
                 <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">Quick Payments via GPay</p>
                 <div className="h-px flex-1 bg-white/5"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
