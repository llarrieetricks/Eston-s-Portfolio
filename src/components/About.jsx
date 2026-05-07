import React from 'react';
import { User } from 'lucide-react';

const About = () => {
  const skills = [
    "Health Records Management", "Healthcare Research", "Data Analysis", 
    "Academic Writing", "Patient-Centred Care", "EHR System Management", 
    "Clinic Preparation", "Data Security & Confidentiality"
  ];

  return (
    <section id="about" className="py-24 px-6 bg-white/50 dark:bg-slate-900/50 border-y border-slate-100 dark:border-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12 justify-center md:justify-start">
          <div className="h-12 w-12 rounded-xl bg-teal-100 dark:bg-teal-900/40 flex items-center justify-center text-teal-600 dark:text-teal-400">
            <User size={24} />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">About Me</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 leading-relaxed text-slate-600 dark:text-slate-300 text-lg font-light">
            <p className="mb-6">
              I am a motivated and detail-oriented graduate with a strong background in health and social sciences. Holding a <strong className="text-teal-700 dark:text-teal-400 font-semibold">First-Class Honours degree</strong> in Health Records and Information Management from Kenyatta University, I am also currently undertaking an <strong className="text-teal-700 dark:text-teal-400 font-semibold">MSc in Health Information</strong> at Chuka University.
            </p>
            <p className="mb-6">
              As an <strong className="font-medium text-slate-800 dark:text-slate-200">Electronic Health Records (EHR) enthusiast</strong> and <strong className="font-medium text-slate-800 dark:text-slate-200">research expert</strong>, I bring tangible experience in healthcare research, data management, and academic writing. I am passionate about enhancing health outcomes through evidence-based practice and continuous learning.
            </p>
            <p>
              I am committed to ethical practice and teamwork, actively seeking opportunities for further professional development in an international setting to contribute consistently to high-quality healthcare services.
            </p>
          </div>
          
          <div className="lg:col-span-5 relative">
            <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-slate-200">Core Competencies</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <span key={index} className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:border-teal-400 dark:hover:border-teal-500 hover:text-teal-700 dark:hover:text-teal-400 transition-colors shadow-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
