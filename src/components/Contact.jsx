import React from 'react';
import { Mail, Phone, Globe, Award } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Let's Work Together</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            I am currently looking for opportunities where I can apply my skills in health tech and information management.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <a href="mailto:estonjuma59@gmail.com" className="bg-white dark:bg-slate-800 p-8 rounded-3xl text-center border border-slate-100 dark:border-slate-700 shadow-sm hover:border-teal-200 dark:hover:border-teal-600 hover:shadow-xl hover:shadow-teal-900/5 transition-all group">
            <div className="h-14 w-14 mx-auto bg-teal-50 dark:bg-teal-900/30 rounded-2xl flex items-center justify-center text-teal-600 dark:text-teal-400 mb-6 group-hover:scale-110 transition-transform">
              <Mail size={28} />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-2">Email Me</h3>
            <p className="text-slate-500 dark:text-slate-400 font-light text-sm">estonjuma59@gmail.com</p>
          </a>

          <a href="tel:+254111658015" className="bg-white dark:bg-slate-800 p-8 rounded-3xl text-center border border-slate-100 dark:border-slate-700 shadow-sm hover:border-teal-200 dark:hover:border-teal-600 hover:shadow-xl hover:shadow-teal-900/5 transition-all group">
            <div className="h-14 w-14 mx-auto bg-teal-50 dark:bg-teal-900/30 rounded-2xl flex items-center justify-center text-teal-600 dark:text-teal-400 mb-6 group-hover:scale-110 transition-transform">
              <Phone size={28} />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-2">Call Me</h3>
            <p className="text-slate-500 dark:text-slate-400 font-light text-sm">(+254) 111 658 015</p>
          </a>

          <a href="https://x.com/the_Dr_Afune" target="_blank" rel="noopener noreferrer" className="bg-white dark:bg-slate-800 p-8 rounded-3xl text-center border border-slate-100 dark:border-slate-700 shadow-sm hover:border-teal-200 dark:hover:border-teal-600 hover:shadow-xl hover:shadow-teal-900/5 transition-all group">
            <div className="h-14 w-14 mx-auto bg-teal-50 dark:bg-teal-900/30 rounded-2xl flex items-center justify-center text-teal-600 dark:text-teal-400 mb-6 group-hover:scale-110 transition-transform">
              <Globe size={28} />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-2">Social Profile</h3>
            <p className="text-slate-500 dark:text-slate-400 font-light text-sm">@the_Dr_Afune</p>
          </a>
        </div>

        <div className="bg-teal-900 rounded-3xl p-8 md:p-10 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6 text-teal-300">
              <Award size={24} />
              <h3 className="text-xl font-bold text-white">Academic Reference</h3>
            </div>
            
            <p className="italic mb-8 text-teal-50 text-lg md:text-xl font-light leading-relaxed">
              "Prof. George Otieno is my former course instructor and academic mentor. He has known me for over five years and can provide an informed assessment of my academic performance, research skills, work ethic, and personal integrity."
            </p>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-teal-700/50 pt-6 gap-4">
              <div>
                <p className="font-bold text-white text-lg">Prof. George Otieno</p>
                <p className="text-teal-300 text-sm">Senior Lecturer, Kenyatta University</p>
              </div>
              <div className="flex flex-col sm:items-end text-sm text-teal-100">
                <a href="mailto:OTIENO.GEORGE@ku.ac.ke" className="hover:text-white transition-colors">OTIENO.GEORGE@ku.ac.ke</a>
                <span>(+254) 719 506 770</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
