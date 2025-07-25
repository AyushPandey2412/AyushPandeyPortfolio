// import React from 'react';
// import { Github, Linkedin, Instagram, Twitter, Mail, Facebook } from 'lucide-react';
// import Navbar from './Navbar';
// import About from './About';
// import Skills from './Skills';
// import Projects from './Projects';
// import WorkExperience from './WorkExperience';
// import Education from './Education';
// import ContactSection from './ContactSection';

// export default function PortfolioHero() {
//   // Smooth scroll function
//   const scrollToSection = (sectionId) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({
//         behavior: 'smooth',
//         block: 'start',
//       });
//     }
//   };

//   return (
//     <div className="min-h-screen text-white relative" style={{ backgroundColor: '#0A192F' }}>
//       {/* Navbar Component */}
//       <Navbar scrollToSection={scrollToSection} />

//       {/* Fixed Left Side - Social Links */}
//       <div className="fixed left-8 bottom-0 z-40 hidden md:block">
//   <div className="flex flex-col items-center">
//     <div className="flex flex-col space-y-5 mb-8">
//       <a
//         href="https://github.com/AyushPandey2412"
//         target="_blank"
//         rel="noopener noreferrer"
//         className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300"
//       >
//         <Github size={20} />
//       </a>
//       <a
//         href="https://www.linkedin.com/in/ayush-pandey-829752260/"
//         target="_blank"
//         rel="noopener noreferrer"
//         className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300"
//       >
//         <Linkedin size={20} />
//       </a>
//       <a
//         href="#"
//         target="_blank"
//         rel="noopener noreferrer"
//         className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300"
//       >
//         <Instagram size={20} />
//       </a>
//       <a
//         href="#"
//         target="_blank"
//         rel="noopener noreferrer"
//         className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300"
//       >
//         <Twitter size={20} />
//       </a>
//       <a
//         href="mailto:ayushpandey5248@gmail.com"
//         className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300"
//       >
//         <Mail size={20} />
//       </a>
//       <a
//         href="#"
//         target="_blank"
//         rel="noopener noreferrer"
//         className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300"
//       >
//         <Facebook size={20} />
//       </a>
//     </div>
//     {/* Vertical Line */}
//     <div className="w-px h-32 bg-gray-600"></div>
//   </div>
// </div>

//       {/* Fixed Right Side - Vertical Text */}
//       <div className="fixed right-8 bottom-0 z-40 hidden md:block">
//         <div className="flex flex-col items-center h-full">
//           <div className="mb-8" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
//             <a href="mailto:up.shrikrishnayajadavetu@example.com" className="text-gray-500 hover:text-teal-400 transition-colors text-sm font-mono tracking-widest">
//               Ayush Pandey
//             </a>
//           </div>
//           {/* Vertical Line */}
//           <div className="w-px h-32 bg-gray-600"></div>
//         </div>
//       </div>

//       {/* Main Scrollable Content */}
//       <main className="pt-16">
//         <div className="min-h-screen flex items-start px-6 lg:px-12 pt-12">
//           <div className="w-full max-w-7xl mx-auto">
//             <div className="ml-0 md:ml-16 lg:ml-24 xl:ml-32">
//               {/* Greeting */}
//               <p className="text-teal-400 text-sm md:text-base lg:text-lg mb-4 md:mb-6 lg:ml-4 lg:mb-2  ml-2.5  font-mono">
//                 &lt; Hello /&gt; I am
//               </p>
              
//               {/* Name */}
//               <h1 className="mb-4" style={{ 
//                 fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, BlinkMacSystemFont, Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif',
//                 fontSize: window.innerWidth < 768 ? '48px' : '80px',
//                 lineHeight: window.innerWidth < 768 ? '52px' : '88px',
//                 color: '#E6F1FF',
//                 fontWeight: '600'
//               }}>
//                 Ayush Pandey
//               </h1>
              
//               {/* Tagline */}
//               <h2 className="text-2xl md:text-4xl lg:text-6xl xl:text-5xl font-semibold text-gray-500 mb-6 md:mb-8 lg:mb-12 leading-tight" style={{ fontFamily: 'Calibri, sans-serif' }}>
//                 I build things for the web & mobile.
//               </h2>
              
//               {/* Description */}
//               <div className="space-y-4 md:space-y-5 text-gray-300 text-base md:text-lg lg:text-lg max-w-2xl leading-relaxed" style={{ fontFamily: 'Calibri, sans-serif', fontWeight: '600' }}>
//               <p>
//                 I'm a <span className="text-teal-400">full-stack developer</span> who enjoys building things that live on the internet.
//               </p>
//               <p>
//                 I focus on writing <span className="text-teal-400">clean</span>, <span className="text-teal-400">scalable</span>, and <span className="text-teal-400">real-time</span> applications using modern web technologies.
//               </p>
//               <p>
//                 I’m deeply interested in <span className="text-teal-400">problem-solving</span>, <span className="text-teal-400">learning new stacks</span>, and crafting smooth user experiences.
//               </p>
//               </div>

//               {/* CTA Button */}
//               <div className="mt-8 md:mt-12 lg:mt-16">
//                 <button 
//                   onClick={() => scrollToSection('contact')} 
//                   className="inline-block border border-teal-400 text-teal-400 px-6 md:px-8 py-3 md:py-4 rounded font-mono text-sm md:text-base hover:bg-teal-400 hover:text-slate-900 transition-all duration-300 cursor-pointer"
//                 >
//                   Let's Work Together
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div id="about">
//           <About></About>
//         </div>
        
//         <div id="skills">
//           <Skills></Skills>
//         </div>
//         <div id="projects">
//           <Projects></Projects>
//         </div>
//         <div id="work-experience">
//          <WorkExperience></WorkExperience>
//         </div>
//         <div id="education">
//          <Education></Education>
//         </div>

//         <div id="contact">
//           <ContactSection></ContactSection>
//         </div>
//       </main>
//     </div>
//   );
// }













import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Instagram, Twitter, Mail, Facebook } from 'lucide-react';
import Navbar from './Navbar';
import About from './About';
import Skills from './Skills';
import Projects from './Projects';
import WorkExperience from './WorkExperience';
import Education from './Education';
import ContactSection from './ContactSection';

export default function PortfolioHero() {
  const [isVisible, setIsVisible] = useState({});

  // Smooth scroll function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({
              ...prev,
              [entry.target.id]: true
            }));
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '-50px'
      }
    );

    // Observe all sections
    const sections = document.querySelectorAll('[data-animate]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen text-white relative" style={{ backgroundColor: '#0A192F' }}>
      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            opacity: 1;
            transform: scale(1.05);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes growUp {
          from {
            height: 0;
          }
          to {
            height: 8rem;
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-slideDown {
          animation: slideDown 0.6s ease-out forwards;
        }

        .animate-bounceIn {
          animation: bounceIn 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-growUp {
          animation: growUp 1s ease-out forwards 1.2s;
          height: 0;
        }

        .animate-stagger-1 { animation-delay: 0.1s; }
        .animate-stagger-2 { animation-delay: 0.2s; }
        .animate-stagger-3 { animation-delay: 0.3s; }
        .animate-stagger-4 { animation-delay: 0.4s; }
        .animate-stagger-5 { animation-delay: 0.5s; }
        .animate-stagger-6 { animation-delay: 0.6s; }
        .animate-stagger-7 { animation-delay: 0.7s; }
        .animate-stagger-8 { animation-delay: 0.8s; }
      `}</style>

      {/* Navbar Component with slide down animation */}
      <div className="animate-slideDown">
        <Navbar scrollToSection={scrollToSection} />
      </div>

      {/* Fixed Left Side - Social Links with slide in from left */}
      <div className="fixed left-8 bottom-0 z-40 hidden md:block animate-slideInLeft animate-stagger-2">
        <div className="flex flex-col items-center">
          <div className="flex flex-col space-y-5 mb-8">
            <a
              href="https://github.com/AyushPandey2412"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300 animate-fadeInUp animate-stagger-3"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/ayush-pandey-829752260/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300 animate-fadeInUp animate-stagger-4"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300 animate-fadeInUp animate-stagger-5"
            >
              <Instagram size={20} />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300 animate-fadeInUp animate-stagger-6"
            >
              <Twitter size={20} />
            </a>
            <a
              href="mailto:ayushpandey5248@gmail.com"
              className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300 animate-fadeInUp animate-stagger-7"
            >
              <Mail size={20} />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300 animate-fadeInUp animate-stagger-8"
            >
              <Facebook size={20} />
            </a>
          </div>
          {/* Vertical Line */}
          <div className="w-px bg-gray-600 animate-growUp"></div>
        </div>
      </div>

      {/* Fixed Right Side - Vertical Text with slide in from right */}
      <div className="fixed right-8 bottom-0 z-40 hidden md:block animate-slideInRight animate-stagger-2">
        <div className="flex flex-col items-center h-full">
          <div className="mb-8" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
            <a href="mailto:up.shrikrishnayajadavetu@example.com" className="text-gray-500 hover:text-teal-400 transition-colors text-sm font-mono tracking-widest">
              Ayush Pandey
            </a>
          </div>
          {/* Vertical Line */}
          <div className="w-px bg-gray-600 animate-growUp"></div>
        </div>
      </div>

      {/* Main Scrollable Content */}
      <main className="pt-16">
        <div className="min-h-screen flex items-start px-6 lg:px-12 pt-12">
          <div className="w-full max-w-7xl mx-auto">
            <div className="ml-0 md:ml-16 lg:ml-24 xl:ml-32">
              {/* Greeting with fade in up */}
              <p className="text-teal-400 text-sm md:text-base lg:text-lg mb-4 md:mb-6 lg:ml-4 lg:mb-2 ml-2.5 font-mono animate-fadeInUp animate-stagger-1">
                &lt; Hello /&gt; I am
              </p>
              
              {/* Name with slide in from left */}
              <h1 className="mb-4 animate-slideInLeft animate-stagger-2" style={{ 
                fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, BlinkMacSystemFont, Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif',
                fontSize: typeof window !== 'undefined' && window.innerWidth < 768 ? '48px' : '80px',
                lineHeight: typeof window !== 'undefined' && window.innerWidth < 768 ? '52px' : '88px',
                color: '#E6F1FF',
                fontWeight: '600'
              }}>
                Ayush Pandey
              </h1>
              
              {/* Tagline with slide in from left */}
              <h2 className="text-2xl md:text-4xl lg:text-6xl xl:text-5xl font-semibold text-gray-500 mb-6 md:mb-8 lg:mb-12 leading-tight animate-slideInLeft animate-stagger-3" style={{ fontFamily: 'Calibri, sans-serif' }}>
                I build things for the web & mobile.
              </h2>
              
              {/* Description with fade in up */}
              <div className="space-y-4 md:space-y-5 text-gray-300 text-base md:text-lg lg:text-lg max-w-2xl leading-relaxed animate-fadeInUp animate-stagger-4" style={{ fontFamily: 'Calibri, sans-serif', fontWeight: '600' }}>
                <p>
                  I'm a <span className="text-teal-400">full-stack developer</span> who enjoys building things that live on the internet.
                </p>
                <p>
                  I focus on writing <span className="text-teal-400">clean</span>, <span className="text-teal-400">scalable</span>, and <span className="text-teal-400">real-time</span> applications using modern web technologies.
                </p>
                <p>
                  I'm deeply interested in <span className="text-teal-400">problem-solving</span>, <span className="text-teal-400">learning new stacks</span>, and crafting smooth user experiences.
                </p>
              </div>

              {/* CTA Button with bounce in */}
              <div className="mt-8 md:mt-12 lg:mt-16">
                <button 
                  onClick={() => scrollToSection('contact')} 
                  className="inline-block border border-teal-400 text-teal-400 px-6 md:px-8 py-3 md:py-4 rounded font-mono text-sm md:text-base hover:bg-teal-400 hover:text-slate-900 transition-all duration-300 cursor-pointer animate-bounceIn animate-stagger-5"
                >
                  Let's Work Together
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sections with scroll animations */}
        <div id="about" data-animate className={`transition-all duration-1000 transform ${isVisible['about'] ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
          <About />
        </div>
        
        <div id="skills" data-animate className={`transition-all duration-1000 transform ${isVisible['skills'] ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
          <Skills />
        </div>
        
        <div id="projects" data-animate className={`transition-all duration-1000 transform ${isVisible['projects'] ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
          <Projects />
        </div>
        
        <div id="work-experience" data-animate className={`transition-all duration-1000 transform ${isVisible['work-experience'] ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
          <WorkExperience />
        </div>
        
        <div id="education" data-animate className={`transition-all duration-1000 transform ${isVisible['education'] ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
          <Education />
        </div>

        <div id="contact" data-animate className={`transition-all duration-1000 transform ${isVisible['contact'] ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
          <ContactSection />
        </div>
      </main>
    </div>
  );
}