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








import React, { useState } from 'react';
import { X, Menu, Download } from 'lucide-react';

export default function Navbar({ scrollToSection }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMobileNavClick = (sectionId) => {
    scrollToSection(sectionId);
    setIsMobileMenuOpen(false);
  };

  // Download your resume file
  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Ayush_Pandey_ResumePP.pdf'; // Your resume file in public folder
    link.download = 'Ayush_Resume.pdf'; // Name when downloaded
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 shadow-lg" style={{ backgroundColor: '#0A192F' }}>
      <div className="flex justify-between items-center px-6 lg:px-12 py-4">
        {/* Logo */}
        <div className="text-2xl font-bold text-teal-400 font-mono hover:scale-110 transition-transform duration-300 cursor-pointer">
          {"Ayush"}
        </div>
        
        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          <button 
            onClick={() => scrollToSection('projects')} 
            className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
          >
            <span className="text-teal-400">01.</span> Projects
          </button>
          <button 
            onClick={() => scrollToSection('about')} 
            className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
          >
            <span className="text-teal-400">02.</span> About
          </button>
          <button 
            onClick={() => scrollToSection('contact')} 
            className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
          >
            <span className="text-teal-400">03.</span> Contact
          </button>
          <button 
            onClick={() => scrollToSection('skills')} 
            className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
          >
            <span className="text-teal-400">04.</span> Skills
          </button>
          
          {/* Resume Download Button */}
          <button 
            onClick={downloadResume}
            className="flex items-center gap-2 border border-teal-400 text-teal-400 px-4 py-2 rounded font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300"
          >
            <Download size={16} />
            Resume
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={toggleMobileMenu}
          className="md:hidden text-teal-400 hover:text-teal-300 transition-colors z-50 relative p-1.5 rounded-md border border-teal-400 hover:bg-teal-400 hover:text-slate-900"
          style={{ backgroundColor: '#112240' }}
        >
          {isMobileMenuOpen ? (
            <X size={20} className="transition-transform duration-300" />
          ) : (
            <Menu size={20} className="transition-transform duration-300" />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay - Click outside to close */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Sidebar */}
      <div className={`fixed top-0 right-0 h-screen w-56 z-50 transform transition-all duration-500 ease-in-out md:hidden border-l border-gray-700 shadow-2xl ${
        isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`} style={{ backgroundColor: '#0A192F' }}>
        <div className="flex flex-col pt-20 px-4">
          <div className="flex flex-col space-y-6">
            <button 
              onClick={() => handleMobileNavClick('projects')} 
              className="text-left text-gray-300 hover:text-teal-400 transition-all duration-300 font-mono text-base cursor-pointer py-2 hover:translate-x-2 transform"
            >
              <span className="text-teal-400">01.</span> Projects
            </button>
            <button 
              onClick={() => handleMobileNavClick('about')} 
              className="text-left text-gray-300 hover:text-teal-400 transition-all duration-300 font-mono text-base cursor-pointer py-2 hover:translate-x-2 transform"
            >
              <span className="text-teal-400">02.</span> About
            </button>
            <button 
              onClick={() => handleMobileNavClick('contact')} 
              className="text-left text-gray-300 hover:text-teal-400 transition-all duration-300 font-mono text-base cursor-pointer py-2 hover:translate-x-2 transform"
            >
              <span className="text-teal-400">03.</span> Contact
            </button>
            <button 
              onClick={() => handleMobileNavClick('skills')} 
              className="text-left text-gray-300 hover:text-teal-400 transition-all duration-300 font-mono text-base cursor-pointer py-2 hover:translate-x-2 transform"
            >
              <span className="text-teal-400">04.</span> Skills
            </button>
            
            {/* Mobile Resume Download Button */}
            <button 
              onClick={() => {
                downloadResume();
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 border border-teal-400 text-teal-400 px-4 py-2.5 rounded font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300 text-center mt-4 hover:scale-105 transform"
            >
              <Download size={16} />
              Resume
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}