import React from 'react';
import { GraduationCap, Award } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-24 px-6 bg-slate-900 border-y border-slate-800">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-16 justify-center">
          <div className="h-12 w-12 rounded-xl bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center">
            <GraduationCap size={24} />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Education & Honours</h2>
        </div>
        
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-8 md:p-10 rounded-3xl hover:bg-slate-800 transition-colors mb-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-2">MSc. Health Information</h3>
              <div className="flex items-center gap-2 text-teal-300 font-medium">
                <GraduationCap size={18} /> Chuka University, Chuka
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className="inline-flex items-center gap-1.5 bg-teal-500/20 text-teal-300 border border-teal-500/30 px-4 py-2 rounded-xl font-bold">
                Currently Undertaking
              </span>
            </div>
          </div>
          <p className="text-slate-400 leading-relaxed font-light text-lg">
            Advancing knowledge in Health Information Systems, Electronic Health Records (EHR) implementations, healthcare data analytics, and advanced research methodologies to bridge the gap between health tech and practical clinical workflows.
          </p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-8 md:p-10 rounded-3xl hover:bg-slate-800 transition-colors">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-2">BSc. Health Records & Information Management</h3>
              <div className="flex items-center gap-2 text-teal-300 font-medium">
                <GraduationCap size={18} /> Kenyatta University, Nairobi
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-4 py-2 rounded-xl font-bold shadow-lg">
                <Award size={18} /> First Class Honours
              </span>
              <span className="text-slate-400 text-sm font-medium">Aug 2020 &mdash; Aug 2024</span>
            </div>
          </div>
          <p className="text-slate-400 leading-relaxed font-light text-lg">
            Completed with First Class Honours, receiving comprehensive training in Health Information Management, healthcare systems, research methodology, data analysis, and professional ethics. The programme developed strong analytical, organizational, and problem-solving skills, with practical exposure to records management and evidence-based practice.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Education;
