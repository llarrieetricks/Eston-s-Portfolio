import React from 'react';
import { Globe, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 px-6 py-16 border-t border-slate-900 transition-colors">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
        <div className="md:col-span-2">
          <div className="text-3xl font-extrabold text-white tracking-tight mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-cyan-400">Eston</span> Oyugi.
          </div>
          <p className="text-slate-400 font-light leading-relaxed max-w-sm mb-6">
            Empowering healthcare facilities with robust records management, data analysis, and patient-centered workflows. Let's work together to improve health outcomes.
          </p>
          <div className="flex gap-4">
            <a href="https://x.com/the_Dr_Afune" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-teal-500 hover:text-white transition-colors" aria-label="X (Twitter)">
              <Globe size={18} />
            </a>
            <a href="mailto:estonjuma59@gmail.com" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-teal-500 hover:text-white transition-colors" aria-label="Email">
              <Mail size={18} />
            </a>
            <a href="tel:+254111658015" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-teal-500 hover:text-white transition-colors" aria-label="Phone">
              <Phone size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
