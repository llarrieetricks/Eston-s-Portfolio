import React, { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Globe, Briefcase, GraduationCap, User, Award, ChevronRight, Activity } from 'lucide-react';
import estonProfile from './assets/Eston.jpeg';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = [
    "Health Records Management", "Healthcare Research", "Data Analysis", 
    "Academic Writing", "Patient-Centred Care", "EHR System Management", 
    "Clinic Preparation", "Data Security & Confidentiality"
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-sans selection:bg-teal-200 selection:text-teal-900 overflow-x-hidden transition-colors duration-300">
      {/* Background Decorative Blobs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-teal-200/30 dark:bg-teal-900/20 blur-[120px]" />
        <div className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] rounded-full bg-cyan-200/30 dark:bg-cyan-900/20 blur-[100px]" />
        <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[60%] rounded-full bg-emerald-200/20 dark:bg-emerald-900/20 blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-800/50 py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <span className="font-extrabold text-2xl bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400 tracking-tight">
              Eston Oyugi.
            </span>
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Experience', 'Education', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 uppercase tracking-widest transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-6">
          <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center gap-16">
            
            {/* Hero Text */}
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

            {/* Profile Image */}
            <div className="relative shrink-0 order-1 md:order-2">
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-400 to-cyan-400 rounded-full blur-2xl opacity-40 dark:opacity-20"></div>
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-8 border-white dark:border-slate-800 shadow-2xl overflow-hidden bg-slate-100 flex items-center justify-center">
                {/* Image Placeholder */}
                <img 
                  src={estonProfile}
                  alt="Eston Oyugi" 
                  className="w-full h-full object-cover" 
                />
              </div>
            </div>

          </div>
        </section>

        {/* About & Skills Section */}
        <section id="about" className="py-24 px-6 bg-white/50 dark:bg-slate-900/50 border-y border-slate-100 dark:border-slate-800">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-12 justify-center md:justify-start">
              <div className="h-12 w-12 rounded-xl bg-teal-100 dark:bg-teal-900/40 flex items-center justify-center text-teal-600 dark:text-teal-400">
                <User size={24} />
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">About Me</h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Bio */}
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
              
              {/* Skills */}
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

        {/* Experience Section */}
        <section id="experience" className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-16 justify-center">
              <div className="h-12 w-12 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-lg shadow-teal-600/30">
                <Briefcase size={24} />
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">Experience</h2>
            </div>

            {/* Timeline Item */}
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

        {/* Education Section */}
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
                Completed with First Class Honours, receiving comprehensive training in health information management, healthcare systems, research methodology, data analysis, and professional ethics. The programme developed strong analytical, organizational, and problem-solving skills, with practical exposure to records management and evidence-based practice.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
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

            {/* Recommendation Box */}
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

      </main>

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

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Experience', 'Education', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-slate-400 hover:text-teal-400 font-light transition-colors flex items-center gap-2">
                    <ChevronRight size={14} className="text-teal-500" /> {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">Contact Info</h4>
            <ul className="space-y-4 font-light text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-teal-500 shrink-0 mt-1" />
                <span>Nairobi, Kenya<br/>Ready for opportunities globally</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-teal-500 shrink-0" />
                <a href="mailto:estonjuma59@gmail.com" className="hover:text-teal-400 transition-colors">estonjuma59@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-teal-500 shrink-0" />
                <a href="tel:+254111658015" className="hover:text-teal-400 transition-colors">(+254) 111 658 015</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto pt-8 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm font-light text-center md:text-left">
            &copy; {new Date().getFullYear()} Eston Oyugi. Health Information Management.
          </p>
          <div className="text-slate-500 text-sm font-light flex gap-4">
            <span className="hover:text-slate-300 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-300 transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
