// import React, { useState } from 'react';
// import { X, Menu } from 'lucide-react';

// export default function Navbar({ scrollToSection }) {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   const toggleMobileMenu = () => {
//     setIsMobileMenuOpen(!isMobileMenuOpen);
//   };

//   const handleMobileNavClick = (sectionId) => {
//     scrollToSection(sectionId);
//     setIsMobileMenuOpen(false);
//   };

//   return (
//     <nav className="fixed top-0 left-0 right-0 z-50 shadow-lg" style={{ backgroundColor: '#0A192F' }}>
//       <div className="flex justify-between items-center px-6 lg:px-12 py-4">
//         {/* Logo */}
//         <div className="text-2xl font-bold text-teal-400 font-mono hover:scale-110 transition-transform duration-300 cursor-pointer">
//           {"Ayush"}
//         </div>
        
//         {/* Desktop Navigation Links */}
//         <div className="hidden md:flex items-center space-x-8">
//           <button 
//             onClick={() => scrollToSection('projects')} 
//             className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
//           >
//             <span className="text-teal-400">01.</span> Projects
//           </button>
//           <button 
//             onClick={() => scrollToSection('about')} 
//             className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
//           >
//             <span className="text-teal-400">02.</span> About
//           </button>
//           <button 
//             onClick={() => scrollToSection('contact')} 
//             className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
//           >
//             <span className="text-teal-400">03.</span> Contact
//           </button>
//           <button 
//             onClick={() => scrollToSection('skills')} 
//             className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
//           >
//             <span className="text-teal-400">04.</span> Skills
//           </button>
//           <a href="#resume" className="border border-teal-400 text-teal-400 px-4 py-2 rounded font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300">
//             Resume
//           </a>
//         </div>

//         {/* Mobile Menu Button */}
//         <button 
//           onClick={toggleMobileMenu}
//           className="md:hidden text-teal-400 hover:text-teal-300 transition-colors z-50 relative p-1.5 rounded-md border border-teal-400 hover:bg-teal-400 hover:text-slate-900"
//           style={{ backgroundColor: '#112240' }}
//         >
//           {isMobileMenuOpen ? (
//             <X size={20} className="transition-transform duration-300" />
//           ) : (
//             <Menu size={20} className="transition-transform duration-300" />
//           )}
//         </button>
//       </div>

//       {/* Mobile Menu Overlay - Click outside to close */}
//       {isMobileMenuOpen && (
//         <div 
//           className="fixed inset-0 z-30 md:hidden"
//           onClick={() => setIsMobileMenuOpen(false)}
//         />
//       )}

//       {/* Mobile Menu Sidebar */}
//       <div className={`fixed top-0 right-0 h-screen w-56 z-50 transform transition-all duration-500 ease-in-out md:hidden border-l border-gray-700 shadow-2xl ${
//         isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
//       }`} style={{ backgroundColor: '#0A192F' }}>
//         <div className="flex flex-col pt-20 px-4">
//           <div className="flex flex-col space-y-6">
//             <button 
//               onClick={() => handleMobileNavClick('projects')} 
//               className="text-left text-gray-300 hover:text-teal-400 transition-all duration-300 font-mono text-base cursor-pointer py-2 hover:translate-x-2 transform"
//             >
//               <span className="text-teal-400">01.</span> Projects
//             </button>
//             <button 
//               onClick={() => handleMobileNavClick('about')} 
//               className="text-left text-gray-300 hover:text-teal-400 transition-all duration-300 font-mono text-base cursor-pointer py-2 hover:translate-x-2 transform"
//             >
//               <span className="text-teal-400">02.</span> About
//             </button>
//             <button 
//               onClick={() => handleMobileNavClick('contact')} 
//               className="text-left text-gray-300 hover:text-teal-400 transition-all duration-300 font-mono text-base cursor-pointer py-2 hover:translate-x-2 transform"
//             >
//               <span className="text-teal-400">03.</span> Contact
//             </button>
//             <button 
//               onClick={() => handleMobileNavClick('skills')} 
//               className="text-left text-gray-300 hover:text-teal-400 transition-all duration-300 font-mono text-base cursor-pointer py-2 hover:translate-x-2 transform"
//             >
//               <span className="text-teal-400">04.</span> Skills
//             </button>
//             <a 
//               href="#resume" 
//               className="inline-block border border-teal-400 text-teal-400 px-4 py-2.5 rounded font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300 text-center mt-4 hover:scale-105 transform"
//               onClick={() => setIsMobileMenuOpen(false)}
//             >
//               Resume
//             </a>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// }








// import React, { useState } from 'react';
// import { X, Menu, Download } from 'lucide-react';

// export default function Navbar({ scrollToSection }) {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   const toggleMobileMenu = () => {
//     setIsMobileMenuOpen(!isMobileMenuOpen);
//   };

//   const handleMobileNavClick = (sectionId) => {
//     scrollToSection(sectionId);
//     setIsMobileMenuOpen(false);
//   };

//   // Download your resume file
//   const downloadResume = () => {
//     const link = document.createElement('a');
//     link.href = '/Ayush_Pandey_Resume.pdf'; // Your resume file in public folder
//     link.download = 'Ayush_Resume.pdf'; // Name when downloaded
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   return (
//     <nav className="fixed top-0 left-0 right-0 z-50 shadow-lg" style={{ backgroundColor: '#0A192F' }}>
//       <div className="flex justify-between items-center px-6 lg:px-12 py-4">
//         {/* Logo */}
//         <div className="text-2xl font-bold text-teal-400 font-mono hover:scale-110 transition-transform duration-300 cursor-pointer">
//           {"Ayush"}
//         </div>
        
//         {/* Desktop Navigation Links */}
//         <div className="hidden md:flex items-center space-x-8">
//           <button 
//             onClick={() => scrollToSection('projects')} 
//             className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
//           >
//             <span className="text-teal-400">01.</span> Projects
//           </button>
//           <button 
//             onClick={() => scrollToSection('about')} 
//             className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
//           >
//             <span className="text-teal-400">02.</span> About
//           </button>
//           <button 
//             onClick={() => scrollToSection('contact')} 
//             className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
//           >
//             <span className="text-teal-400">03.</span> Contact
//           </button>
//           <button 
//             onClick={() => scrollToSection('skills')} 
//             className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
//           >
//             <span className="text-teal-400">04.</span> Skills
//           </button>
          
//           {/* Resume Download Button */}
//           <button 
//             onClick={downloadResume}
//             className="flex items-center gap-2 border border-teal-400 text-teal-400 px-4 py-2 rounded font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300"
//           >
//             <Download size={16} />
//             Resume
//           </button>
//         </div>

//         {/* Mobile Menu Button */}
//         <button 
//           onClick={toggleMobileMenu}
//           className="md:hidden text-teal-400 hover:text-teal-300 transition-colors z-50 relative p-1.5 rounded-md border border-teal-400 hover:bg-teal-400 hover:text-slate-900"
//           style={{ backgroundColor: '#112240' }}
//         >
//           {isMobileMenuOpen ? (
//             <X size={20} className="transition-transform duration-300" />
//           ) : (
//             <Menu size={20} className="transition-transform duration-300" />
//           )}
//         </button>
//       </div>

//       {/* Mobile Menu Overlay - Click outside to close */}
//       {isMobileMenuOpen && (
//         <div 
//           className="fixed inset-0 z-30 md:hidden"
//           onClick={() => setIsMobileMenuOpen(false)}
//         />
//       )}

//       {/* Mobile Menu Sidebar */}
//       <div className={`fixed top-0 right-0 h-screen w-56 z-50 transform transition-all duration-500 ease-in-out md:hidden border-l border-gray-700 shadow-2xl ${
//         isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
//       }`} style={{ backgroundColor: '#0A192F' }}>
//         <div className="flex flex-col pt-20 px-4">
//           <div className="flex flex-col space-y-6">
//             <button 
//               onClick={() => handleMobileNavClick('projects')} 
//               className="text-left text-gray-300 hover:text-teal-400 transition-all duration-300 font-mono text-base cursor-pointer py-2 hover:translate-x-2 transform"
//             >
//               <span className="text-teal-400">01.</span> Projects
//             </button>
//             <button 
//               onClick={() => handleMobileNavClick('about')} 
//               className="text-left text-gray-300 hover:text-teal-400 transition-all duration-300 font-mono text-base cursor-pointer py-2 hover:translate-x-2 transform"
//             >
//               <span className="text-teal-400">02.</span> About
//             </button>
//             <button 
//               onClick={() => handleMobileNavClick('contact')} 
//               className="text-left text-gray-300 hover:text-teal-400 transition-all duration-300 font-mono text-base cursor-pointer py-2 hover:translate-x-2 transform"
//             >
//               <span className="text-teal-400">03.</span> Contact
//             </button>
//             <button 
//               onClick={() => handleMobileNavClick('skills')} 
//               className="text-left text-gray-300 hover:text-teal-400 transition-all duration-300 font-mono text-base cursor-pointer py-2 hover:translate-x-2 transform"
//             >
//               <span className="text-teal-400">04.</span> Skills
//             </button>
            
//             {/* Mobile Resume Download Button */}
//             <button 
//               onClick={() => {
//                 downloadResume();
//                 setIsMobileMenuOpen(false);
//               }}
//               className="flex items-center justify-center gap-2 border border-teal-400 text-teal-400 px-4 py-2.5 rounded font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300 text-center mt-4 hover:scale-105 transform"
//             >
//               <Download size={16} />
//               Resume
//             </button>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// }


// import React, { useState, useEffect } from 'react';
// import { X, Menu, Download, Github, Linkedin, Mail } from 'lucide-react';

// export default function Navbar({ scrollToSection }) {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [activeSection, setActiveSection] = useState('');

//   // Handle scroll effect for navbar background
//   useEffect(() => {
//     const handleScroll = () => {
//       const isScrolled = window.scrollY > 10;
//       setScrolled(isScrolled);
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const toggleMobileMenu = () => {
//     setIsMobileMenuOpen(!isMobileMenuOpen);
//   };

//   const handleMobileNavClick = (sectionId) => {
//     scrollToSection(sectionId);
//     setIsMobileMenuOpen(false);
//   };

//   const handleNavClick = (sectionId) => {
//     scrollToSection(sectionId);
//     setActiveSection(sectionId);
//   };

//   // Download resume function
//   const downloadResume = () => {
//     const link = document.createElement('a');
//     link.href = '/Ayush_Pandey_Resume.pdf';
//     link.download = 'Ayush_Resume.pdf';
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const navItems = [
//     { id: 'projects', label: 'Projects', number: '01' },
//     { id: 'about', label: 'About', number: '02' },
//     { id: 'contact', label: 'Contact', number: '03' },
//     { id: 'skills', label: 'Skills', number: '04' }
//   ];

//   return (
//     <>
//       <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
//         scrolled ? 'shadow-xl backdrop-blur-md' : 'shadow-lg'
//       }`} style={{ 
//         backgroundColor: scrolled ? 'rgba(10, 25, 47, 0.95)' : '#0A192F'
//       }}>
//         <div className="flex justify-between items-center px-6 lg:px-12 py-4">
//           {/* Enhanced Logo with animation */}
//           <div 
//             className="relative group cursor-pointer"
//             onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//           >
//             <div className="text-2xl font-bold text-teal-400 font-mono hover:scale-110 transition-all duration-300 relative z-10">
//               {"<Ayush />"}
//             </div>
//             <div className="absolute inset-0 bg-teal-400 opacity-0 group-hover:opacity-10 rounded-md transform scale-110 transition-all duration-300"></div>
//           </div>
          
//           {/* Desktop Navigation Links */}
//           <div className="hidden md:flex items-center space-x-8">
//             {navItems.map((item) => (
//               <button 
//                 key={item.id}
//                 onClick={() => handleNavClick(item.id)} 
//                 className={`relative text-gray-300 hover:text-teal-400 transition-all duration-300 font-mono text-sm cursor-pointer group ${
//                   activeSection === item.id ? 'text-teal-400' : ''
//                 }`}
//               >
//                 <span className="text-teal-400">{item.number}.</span> {item.label}
//                 <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-teal-400 transition-all duration-300 group-hover:w-full"></span>
//               </button>
//             ))}
            
//             {/* Enhanced Resume Download Button */}
//             <button 
//               onClick={downloadResume}
//               className="flex items-center gap-2 border border-teal-400 text-teal-400 px-4 py-2 rounded font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300 hover:scale-105 transform hover:shadow-lg hover:shadow-teal-400/20"
//             >
//               <Download size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" />
//               Resume
//             </button>
//           </div>

//           {/* Enhanced Mobile Menu Button */}
//           <button 
//             onClick={toggleMobileMenu}
//             className="md:hidden text-teal-400 hover:text-teal-300 transition-all duration-300 z-50 relative p-2 rounded-md border border-teal-400 hover:bg-teal-400 hover:text-slate-900 hover:scale-110 transform"
//             style={{ backgroundColor: '#112240' }}
//           >
//             <div className={`transition-all duration-300 ${isMobileMenuOpen ? 'rotate-180' : ''}`}>
//               {isMobileMenuOpen ? (
//                 <X size={20} />
//               ) : (
//                 <Menu size={20} />
//               )}
//             </div>
//           </button>
//         </div>
//       </nav>

//       {/* Mobile Menu Portal */}
//       {isMobileMenuOpen && (
//         <div className="fixed inset-0 z-50 md:hidden">
//           {/* Overlay */}
//           <div 
//             className="absolute inset-0 bg-black bg-opacity-60"
//             onClick={() => setIsMobileMenuOpen(false)}
//           />
          
//           {/* Mobile Menu Sidebar */}
//           <div className={`absolute top-0 right-0 h-auto max-h-screen w-64 transform transition-all duration-500 ease-in-out border-l-2 border-teal-400/30 shadow-2xl ${
//             isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
//           }`} style={{ 
//             backgroundColor: '#112240',
//             boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.5)'
//           }}>
//             <div className="flex flex-col">
//               {/* Mobile menu header with close button */}
//               <div className="pt-16 px-6 pb-4 relative">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <div className="text-base font-mono text-teal-400 mb-2">Navigation</div>
//                     <div className="w-8 h-0.5 bg-teal-400"></div>
//                   </div>
//                   <button
//                     onClick={() => setIsMobileMenuOpen(false)}
//                     className="text-gray-400 hover:text-teal-400 transition-all duration-300 p-1.5 rounded-md hover:bg-teal-400/10 hover:scale-110 transform"
//                   >
//                     <X size={18} />
//                   </button>
//                 </div>
//               </div>

//               {/* Navigation items */}
//               <div className="flex flex-col space-y-3 px-6">
//                 {navItems.map((item, index) => (
//                   <button 
//                     key={item.id}
//                     onClick={() => handleMobileNavClick(item.id)} 
//                     className="text-left text-gray-300 hover:text-teal-400 transition-all duration-300 font-mono text-sm cursor-pointer py-2 hover:translate-x-2 transform border-b border-gray-800 hover:border-teal-400/30 group"
//                     style={{ animationDelay: `${index * 100}ms` }}
//                   >
//                     <div className="flex items-center justify-between">
//                       <span>
//                         <span className="text-teal-400">{item.number}.</span> {item.label}
//                       </span>
//                       <span className="text-xs text-gray-500 group-hover:text-teal-400 transition-colors">→</span>
//                     </div>
//                   </button>
//                 ))}
                
//                 {/* Mobile Resume Download Button */}
//                 <button 
//                   onClick={() => {
//                     downloadResume();
//                     setIsMobileMenuOpen(false);
//                   }}
//                   className="flex items-center justify-center gap-2 border border-teal-400 text-teal-400 px-4 py-2.5 rounded font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300 text-center mt-4 hover:scale-105 transform hover:shadow-lg hover:shadow-teal-400/20"
//                 >
//                   <Download size={16} />
//                   Download Resume
//                 </button>
//               </div>

//               {/* Social links in mobile menu */}
//               <div className="px-6 py-6">
//                 <div className="text-xs font-mono text-gray-400 mb-3">Connect with me</div>
//                 <div className="flex justify-center space-x-5">
//                   <a 
//                     href="https://github.com/ayushpandey" 
//                     className="text-gray-400 hover:text-teal-400 transition-all duration-300 p-2 rounded-md hover:bg-teal-400/10 hover:scale-110 transform"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                   >
//                     <Github size={18} />
//                   </a>
//                   <a 
//                     href="https://linkedin.com/in/ayushpandey" 
//                     className="text-gray-400 hover:text-teal-400 transition-all duration-300 p-2 rounded-md hover:bg-teal-400/10 hover:scale-110 transform"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                   >
//                     <Linkedin size={18} />
//                   </a>
//                   <a 
//                     href="mailto:ayush@example.com" 
//                     className="text-gray-400 hover:text-teal-400 transition-all duration-300 p-2 rounded-md hover:bg-teal-400/10 hover:scale-110 transform"
//                   >
//                     <Mail size={18} />
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }


import React, { useState, useEffect } from 'react';
import { X, Menu, Download, Github, Linkedin, Mail } from 'lucide-react';

export default function Navbar({ scrollToSection }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Handle scroll effect for navbar background
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMobileNavClick = (sectionId) => {
    scrollToSection(sectionId);
    setIsMobileMenuOpen(false);
  };

  const handleNavClick = (sectionId) => {
    scrollToSection(sectionId);
    setActiveSection(sectionId);
  };

  // Download resume function
  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Ayush_Pandey_Resume.pdf';
    link.download = 'Ayush_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const navItems = [
    { id: 'projects', label: 'Projects', number: '01' },
    { id: 'about', label: 'About', number: '02' },
    { id: 'contact', label: 'Contact', number: '03' },
    { id: 'skills', label: 'Skills', number: '04' }
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'shadow-xl backdrop-blur-md' : 'shadow-lg'
      }`} style={{ 
        backgroundColor: scrolled ? 'rgba(10, 25, 47, 0.95)' : '#0A192F'
      }}>
        <div className="flex justify-between items-center px-6 lg:px-12 py-4">
          {/* Enhanced Logo with animation */}
          <div 
            className="relative group cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="text-2xl font-bold text-teal-400 font-mono hover:scale-110 transition-all duration-300 relative z-10">
              {"<Ayush />"}
            </div>
            <div className="absolute inset-0 bg-teal-400 opacity-0 group-hover:opacity-10 rounded-md transform scale-110 transition-all duration-300"></div>
          </div>
          
          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => handleNavClick(item.id)} 
                className={`relative text-gray-300 hover:text-teal-400 transition-all duration-300 font-mono text-sm cursor-pointer group ${
                  activeSection === item.id ? 'text-teal-400' : ''
                }`}
              >
                <span className="text-teal-400">{item.number}.</span> {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-teal-400 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
            
            {/* Enhanced Resume Download Button */}
            <button 
              onClick={downloadResume}
              className="flex items-center gap-2 border border-teal-400 text-teal-400 px-4 py-2 rounded font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300 hover:scale-105 transform hover:shadow-lg hover:shadow-teal-400/20"
            >
              <Download size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" />
              Resume
            </button>
          </div>

          {/* Enhanced Mobile Menu Button - Fixed z-index */}
          <button 
            onClick={toggleMobileMenu}
            className={`md:hidden text-teal-400 hover:text-teal-300 transition-all duration-300 z-50 relative p-2 rounded-md border border-teal-400 hover:scale-110 transform ${
              isMobileMenuOpen ? 'bg-teal-400 text-slate-900' : 'hover:bg-teal-400 hover:text-slate-900'
            }`}
            style={{ backgroundColor: isMobileMenuOpen ? '#14B8A6' : '#112240' }}
          >
            <div className={`transition-all duration-300 ${isMobileMenuOpen ? 'rotate-180' : ''}`}>
              {isMobileMenuOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Portal - Fixed positioning and z-index */}
      <div className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
        isMobileMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'
      }`}>
        {/* Overlay - Improved backdrop */}
        <div 
          className={`absolute inset-0 bg-black transition-opacity duration-300 ${
            isMobileMenuOpen ? 'opacity-60' : 'opacity-0'
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
        />
        
        {/* Mobile Menu Sidebar */}
        <div className={`absolute top-0 right-0 h-full w-72 transform transition-all duration-300 ease-out border-l-2 border-teal-400/30 shadow-2xl ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`} style={{ 
          backgroundColor: '#112240',
          boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.5)'
        }}>
          <div className="flex flex-col h-full overflow-y-auto">
            {/* Mobile menu header */}
            <div className="pt-20 px-6 pb-6 border-b border-gray-800">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-base font-mono text-teal-400 mb-2">Navigation</div>
                  <div className="w-12 h-0.5 bg-teal-400"></div>
                </div>
              </div>
            </div>

            {/* Navigation items */}
            <div className="flex flex-col px-6 py-6 flex-1">
              {navItems.map((item, index) => (
                <button 
                  key={item.id}
                  onClick={() => handleMobileNavClick(item.id)} 
                  className="text-left text-gray-300 hover:text-teal-400 transition-all duration-300 font-mono text-base cursor-pointer py-4 hover:translate-x-2 transform border-b border-gray-800/50 hover:border-teal-400/30 group"
                  style={{ 
                    animation: isMobileMenuOpen ? `slideInFromRight 0.3s ease-out ${index * 100}ms both` : 'none'
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span>
                      <span className="text-teal-400 text-sm">{item.number}.</span>{' '}
                      <span className="text-lg">{item.label}</span>
                    </span>
                    <span className="text-sm text-gray-500 group-hover:text-teal-400 transition-colors transform group-hover:translate-x-1">→</span>
                  </div>
                </button>
              ))}
              
              {/* Mobile Resume Download Button */}
              <button 
                onClick={() => {
                  downloadResume();
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 border-2 border-teal-400 text-teal-400 px-6 py-3 rounded-md font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300 text-center mt-8 hover:scale-105 transform hover:shadow-lg hover:shadow-teal-400/20"
              >
                <Download size={16} />
                Download Resume
              </button>
            </div>

            {/* Social links in mobile menu */}
            <div className="px-6 py-6 border-t border-gray-800">
              <div className="text-xs font-mono text-gray-400 mb-4 text-center">Connect with me</div>
              <div className="flex justify-center space-x-6">
                <a 
                  href="https://github.com/ayushpandey" 
                  className="text-gray-400 hover:text-teal-400 transition-all duration-300 p-3 rounded-md hover:bg-teal-400/10 hover:scale-110 transform"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={20} />
                </a>
                <a 
                  href="https://linkedin.com/in/ayushpandey" 
                  className="text-gray-400 hover:text-teal-400 transition-all duration-300 p-3 rounded-md hover:bg-teal-400/10 hover:scale-110 transform"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={20} />
                </a>
                <a 
                  href="mailto:ayush@example.com" 
                  className="text-gray-400 hover:text-teal-400 transition-all duration-300 p-3 rounded-md hover:bg-teal-400/10 hover:scale-110 transform"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add custom styles for animations */}
      <style jsx>{`
        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
}

