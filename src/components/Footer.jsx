import React from 'react';
import { Globe, Mail, Phone, ChevronRight, MapPin } from 'lucide-react';

const Footer = () => {
  const quickLinks = ['Home', 'About', 'Experience', 'Education', 'Contact'];

  return (
    <footer className="bg-slate-950 px-6 py-16 border-t border-slate-900 transition-colors">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="text-3xl font-extrabold text-white tracking-tight mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-cyan-400">Eston</span> Oyugi.
            </div>
            <p className="text-slate-400 font-light leading-relaxed max-w-sm mb-6">
              Empowering healthcare facilities with robust records management, data analysis, and patient-centered workflows. Let's work together to improve health outcomes.
            </p>
            <div className="flex gap-4">
              <a href="https://x.com/the_Dr_Afune" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-900/80 flex items-center justify-center text-slate-400 hover:bg-teal-500 hover:text-white transition-colors border border-slate-800" aria-label="X (Twitter)">
                <Globe size={18} />
              </a>
              <a href="mailto:estonjuma59@gmail.com" className="w-10 h-10 rounded-full bg-slate-900/80 flex items-center justify-center text-slate-400 hover:bg-teal-500 hover:text-white transition-colors border border-slate-800" aria-label="Email">
                <Mail size={18} />
              </a>
              <a href="tel:+254111658015" className="w-10 h-10 rounded-full bg-slate-900/80 flex items-center justify-center text-slate-400 hover:bg-teal-500 hover:text-white transition-colors border border-slate-800" aria-label="Phone">
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-slate-400 hover:text-teal-400 transition-colors flex items-center gap-2 group text-sm md:text-base">
                    <ChevronRight size={14} className="text-teal-500/80 group-hover:text-teal-400 transition-colors" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Contact Info</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-slate-400">
                <MapPin size={20} className="text-teal-500 shrink-0 mt-1" />
                <div>
                  <p className="text-slate-300 font-medium">Nairobi, Kenya</p>
                  <p className="text-sm font-light mt-1">Ready for opportunities globally</p>
                </div>
              </li>
              <li className="flex items-center gap-4 text-slate-400">
                <Mail size={20} className="text-teal-500 shrink-0" />
                <a href="mailto:estonjuma59@gmail.com" className="hover:text-teal-400 transition-colors text-sm md:text-base">estonjuma59@gmail.com</a>
              </li>
              <li className="flex items-center gap-4 text-slate-400">
                <Phone size={20} className="text-teal-500 shrink-0" />
                <a href="tel:+254111658015" className="hover:text-teal-400 transition-colors text-sm md:text-base">(+254) 111 658 015</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright & Legal */}
        <div className="pt-8 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm font-light text-center md:text-left">
            © 2026 Eston Oyugi. Health Information Management.
          </p>
          <div className="flex gap-6 text-sm text-slate-500 font-light">
            <a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-teal-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
