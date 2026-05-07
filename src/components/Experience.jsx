import React from 'react';
import { Briefcase, Activity, MapPin } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-16 justify-center">
          <div className="h-12 w-12 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-lg shadow-teal-600/30">
            <Briefcase size={24} />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">Experience</h2>
        </div>

        <div className="relative border-l-2 border-teal-200 dark:border-teal-800 ml-4 md:ml-6 pb-4">
          <div className="mb-10 ml-8 relative group">
            <span className="absolute -left-[45px] flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 dark:bg-teal-900/50 ring-8 ring-slate-50 dark:ring-slate-950 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300 text-teal-600 dark:text-teal-400">
              <Activity size={20} />
            </span>
            
            <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:shadow-teal-900/5 dark:hover:shadow-teal-900/20 transition-all duration-300 transform group-hover:-translate-y-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">Medical Records Manager</h3>
                <span className="px-4 py-1.5 bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400 rounded-full text-sm font-bold whitespace-nowrap">
                  May 2024 &mdash; Aug 2024
                </span>
              </div>
              <h4 className="text-teal-600 dark:text-teal-500 font-semibold mb-6 flex items-center gap-2">
                <MapPin size={16} /> Kenyatta University Teaching, Research & Referral Hospital
              </h4>
              
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-3 text-slate-600 dark:text-slate-300 font-light">
                {[
                  "Maintained strict patient confidentiality",
                  "Collected, stored, & retrieved medical records",
                  "Secured health record exchange",
                  "Prepared Clinics & updated bed bureaus",
                  "Captured data at service points",
                  "Managed HIV/AIDS CCC data",
                  "Provided First Aid / BLS in emergencies",
                  "Handled disaster management & reporting"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-400 dark:bg-teal-500 shrink-0"></div>
                    <span className="leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
