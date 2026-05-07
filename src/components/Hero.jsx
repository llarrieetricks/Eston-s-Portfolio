import React from 'react';
import { Activity, ChevronRight } from 'lucide-react';
import estonProfile from '../assets/Eston.jpeg';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center gap-16">
        <div className="text-center md:text-left flex-1 order-2 md:order-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-white dark:bg-slate-900 border border-teal-100 dark:border-teal-900 shadow-sm text-teal-700 dark:text-teal-400 text-sm font-bold tracking-wide">
            <Activity size={16} />
            Health Information Professional
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 text-slate-900 dark:text-white leading-tight">
            Hi, I'm <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 via-emerald-500 to-cyan-500 dark:from-teal-400 dark:via-emerald-400 dark:to-cyan-400">
              Eston Oyugi
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto md:mx-0 leading-relaxed font-light">
            Improving health outcomes through evidence-based practice, patient-centred care, and meticulous data management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href="#contact" className="group px-8 py-3.5 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-all font-semibold flex items-center justify-center gap-2 shadow-lg shadow-teal-600/20 dark:shadow-teal-900/40 hover:shadow-teal-600/40 hover:-translate-y-0.5">
              Let's Connect <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#experience" className="px-8 py-3.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-teal-300 dark:hover:border-teal-600 hover:bg-teal-50 dark:hover:bg-slate-700 transition-all font-semibold flex items-center justify-center gap-2 shadow-sm hover:text-teal-700 dark:hover:text-teal-400 hover:-translate-y-0.5">
              View Experience
            </a>
          </div>
        </div>

        <div className="relative shrink-0 order-1 md:order-2">
          <div className="absolute inset-0 bg-gradient-to-tr from-teal-400 to-cyan-400 rounded-full blur-2xl opacity-40 dark:opacity-20"></div>
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-8 border-white dark:border-slate-800 shadow-2xl overflow-hidden bg-slate-100 flex items-center justify-center">
            <img 
              src={estonProfile}
              alt="Eston Oyugi" 
              className="w-full h-full object-cover" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
