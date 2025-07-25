// import React from 'react';
// import { Github, Linkedin, Instagram, Twitter, Mail, Facebook } from 'lucide-react';

// export default function PortfolioHero() {
//   return (
//     <div className="min-h-screen bg-slate-900 text-white relative">
//       {/* Fixed Navigation Bar */}
//       <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
//         <div className="flex justify-between items-center px-6 lg:px-12 py-4">
//           {/* Logo */}
//           <div className="text-2xl font-bold text-teal-400 font-mono">
//             g
//           </div>
          
//           {/* Navigation Links */}
//           <div className="hidden md:flex items-center space-x-8">
//             <a href="#projects" className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm">
//               <span className="text-teal-400">01.</span> Projects
//             </a>
//             <a href="#blog" className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm">
//               <span className="text-teal-400">02.</span> Blog
//             </a>
//             <a href="#uses" className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm">
//               <span className="text-teal-400">03.</span> Uses
//             </a>
//             <a href="#music" className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm">
//               <span className="text-teal-400">04.</span> Music
//             </a>
//             <a href="#resume" className="border border-teal-400 text-teal-400 px-4 py-2 rounded font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300">
//               Resume
//             </a>
//           </div>

//           {/* Mobile Menu Button */}
//           <button className="md:hidden text-teal-400">
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//             </svg>
//           </button>
//         </div>
//       </nav>

//       {/* Fixed Left Side - Social Links */}
//       <div className="fixed left-8 bottom-0 z-40">
//         <div className="flex flex-col items-center">
//           <div className="flex flex-col space-y-5 mb-8">
//             <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Github size={20} />
//             </a>
//             <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Linkedin size={20} />
//             </a>
//             <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Instagram size={20} />
//             </a>
//             <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Twitter size={20} />
//             </a>
//             <a href="mailto:contact@ayush.com" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Mail size={20} />
//             </a>
//             <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Facebook size={20} />
//             </a>
//           </div>
//           {/* Vertical Line */}
//           <div className="w-px h-32 bg-gray-600"></div>
//         </div>
//       </div>

//       {/* Fixed Right Side - Vertical Text */}
//       <div className="fixed right-8 bottom-0 z-40">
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
//             <div className="ml-16 lg:ml-24 xl:ml-32">
//               {/* Greeting */}
//               <p className="text-teal-400 text-base lg:text-lg mb-6 font-mono">
//                 Hello, World! I am
//               </p>
              
//               {/* Name */}
//               <h1 className="text-5xl lg:text-7xl xl:text-6xl font-bold text-white mb-4 leading-tight">
//                 Ayush Pandey
//               </h1>
              
//               {/* Tagline */}
//               <h2 className="text-4xl lg:text-6xl xl:text-5xl font-bold text-gray-500 mb-8 lg:mb-12 leading-tight">
//                 I build things for the web & mobile.
//               </h2>
              
//               {/* Description */}
//               <div className="space-y-5 text-gray-300 text-lg lg:text-lg max-w-2xl leading-relaxed">
//                 <p>
//                   I'm a <span className="text-teal-400">developer</span> and a passionate <span className="text-teal-400">photographer</span>.
//                 </p>
//                 <p>
//                   I often <span className="text-teal-400">write blogs</span> and occasionally design things.
//                 </p>
//                 <p>
//                   Mobile App Lead at <span className="text-teal-400">Leap Wallet</span>.
//                 </p>
//               </div>
              
//               {/* CTA Button */}
//               <div className="mt-12 lg:mt-16">
//                 <a href="#contact" className="inline-block border border-teal-400 text-teal-400 px-8 py-4 rounded font-mono text-base hover:bg-teal-400 hover:text-slate-900 transition-all duration-300">
//                   Hire Me
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
        
//         {/* Additional sections for scrolling demo */}
//         <section className="min-h-screen flex items-center justify-center px-6 lg:px-12">
//           <div className="text-center">
//             <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">About Section</h2>
//             <p className="text-gray-300 text-lg max-w-2xl mx-auto">
//               This demonstrates the scrolling behavior. The social links on the left and email on the right stay fixed while this content scrolls.
//             </p>
//           </div>
//         </section>
        
//         <section className="min-h-screen flex items-center justify-center px-6 lg:px-12">
//           <div className="text-center">
//             <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Projects Section</h2>
//             <p className="text-gray-300 text-lg max-w-2xl mx-auto">
//               More content to show the fixed positioning of the side elements while the main content scrolls smoothly.
//             </p>
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }




// import React from 'react';
// import { Github, Linkedin, Instagram, Twitter, Mail, Facebook } from 'lucide-react';

// export default function PortfolioHero() {
//   return (
//     <div className="min-h-screen text-white relative" style={{ backgroundColor: '#0A192F' }}>
//       {/* Fixed Navigation Bar */}
//       <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm" style={{ backgroundColor: 'rgba(10, 25, 47, 0.95)' }}>
//         <div className="flex justify-between items-center px-6 lg:px-12 py-4">
//           {/* Logo */}
//           <div className="text-2xl font-bold text-teal-400 font-mono">
//             g
//           </div>
          
//           {/* Navigation Links */}
//           <div className="hidden md:flex items-center space-x-8">
//             <a href="#projects" className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm">
//               <span className="text-teal-400">01.</span> Projects
//             </a>
//             <a href="#blog" className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm">
//               <span className="text-teal-400">02.</span> Blog
//             </a>
//             <a href="#uses" className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm">
//               <span className="text-teal-400">03.</span> Uses
//             </a>
//             <a href="#music" className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm">
//               <span className="text-teal-400">04.</span> Music
//             </a>
//             <a href="#resume" className="border border-teal-400 text-teal-400 px-4 py-2 rounded font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300">
//               Resume
//             </a>
//           </div>

//           {/* Mobile Menu Button */}
//           <button className="md:hidden text-teal-400">
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//             </svg>
//           </button>
//         </div>
//       </nav>

//       {/* Fixed Left Side - Social Links */}
//       <div className="fixed left-8 bottom-0 z-40">
//         <div className="flex flex-col items-center">
//           <div className="flex flex-col space-y-5 mb-8">
//             <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Github size={20} />
//             </a>
//             <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Linkedin size={20} />
//             </a>
//             <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Instagram size={20} />
//             </a>
//             <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Twitter size={20} />
//             </a>
//             <a href="mailto:contact@ayush.com" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Mail size={20} />
//             </a>
//             <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Facebook size={20} />
//             </a>
//           </div>
//           {/* Vertical Line */}
//           <div className="w-px h-32 bg-gray-600"></div>
//         </div>
//       </div>

//       {/* Fixed Right Side - Vertical Text */}
//       <div className="fixed right-8 bottom-0 z-40">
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
//             <div className="ml-16 lg:ml-24 xl:ml-32">
//               {/* Greeting */}
//               <p className="text-teal-400 text-base lg:text-lg mb-2 ml-4 font-mono">
//                 Hello, World! I am
//               </p>
              
//               {/* Name */}
//               {/* <h1 className="text-5xl lg:text-7xl xl:text-7.5xl font-semibold text-white mb-4 leading-tight" style={{ fontFamily: 'Calibri, sans-serif' }}>
//                 Ayush Pandey
//               </h1> */}
//               <h1 className="mb-4" style={{ 
//                 fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, BlinkMacSystemFont, Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif',
//                 fontSize: '80px',
//                 lineHeight: '88px',
//                 color: '#E6F1FF',
//                 fontWeight: '700'
//               }}>
//                 Ayush Pandey
//               </h1>
              
//               {/* Tagline */}
//               <h2 className="text-4xl lg:text-6xl xl:text-5xl font-semibold text-gray-500 mb-8 lg:mb-12 leading-tight" style={{ fontFamily: 'Calibri, sans-serif' }}>
//                 I build things for the web & mobile.
//               </h2>
              
//               {/* Description */}
//               <div className="space-y-5 text-gray-300 text-lg lg:text-lg max-w-2xl leading-relaxed" style={{ fontFamily: 'Calibri, sans-serif', fontWeight: '600' }}>
//                 <p>
//                   I'm a <span className="text-teal-400">developer</span> and a passionate <span className="text-teal-400">photographer</span>.
//                 </p>
//                 <p>
//                   I often <span className="text-teal-400">write blogs</span> and occasionally design things.
//                 </p>
//                 <p>
//                   Mobile App Lead at <span className="text-teal-400">Leap Wallet</span>.
//                 </p>
//               </div>
              
//               {/* CTA Button */}
//               <div className="mt-12 lg:mt-16">
//                 <a href="#contact" className="inline-block border border-teal-400 text-teal-400 px-8 py-4 rounded font-mono text-base hover:bg-teal-400 hover:text-slate-900 transition-all duration-300">
//                   Hire Me
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
        
//         {/* Additional sections for scrolling demo */}
//         <section className="min-h-screen flex items-center justify-center px-6 lg:px-12">
//           <div className="text-center">
//             <h2 className="text-3xl lg:text-4xl font-semibold text-white mb-6" style={{ fontFamily: 'Calibri, sans-serif' }}>About Section</h2>
//             <p className="text-gray-300 text-lg max-w-2xl mx-auto" style={{ fontFamily: 'Calibri, sans-serif', fontWeight: '600' }}>
//               This demonstrates the scrolling behavior. The social links on the left and email on the right stay fixed while this content scrolls.
//             </p>
//           </div>
//         </section>
        
//         <section className="min-h-screen flex items-center justify-center px-6 lg:px-12">
//           <div className="text-center">
//             <h2 className="text-3xl lg:text-4xl font-semibold text-white mb-6" style={{ fontFamily: 'Calibri, sans-serif' }}>Projects Section</h2>
//             <p className="text-gray-300 text-lg max-w-2xl mx-auto" style={{ fontFamily: 'Calibri, sans-serif', fontWeight: '600' }}>
//               More content to show the fixed positioning of the side elements while the main content scrolls smoothly.
//             </p>
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }



// import React from 'react';
// import { Github, Linkedin, Instagram, Twitter, Mail, Facebook, Contact } from 'lucide-react';
// import About from './About';
// import Skills from './Skills';
// import Projects from './Projects';
// import WorkExperience from './WorkExperience';
// import Education from './Education';
// import ContactSection from './ContactSection';

// export default function PortfolioHero() {
//   return (
//     <div className="min-h-screen text-white relative" style={{ backgroundColor: '#0A192F' }}>
//       {/* Fixed Navigation Bar */}
//       <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm" style={{ backgroundColor: 'rgba(10, 25, 47, 0.95)' }}>
//         <div className="flex justify-between items-center px-6 lg:px-12 py-4">
//           {/* Logo */}
//           <div className="text-2xl font-bold text-teal-400 font-mono">
//             Ayush
//           </div>
          
//           {/* Navigation Links */}
//           <div className="hidden md:flex items-center space-x-8">
//             <a href="#projects" className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm">
//               <span className="text-teal-400">01.</span> Projects
//             </a>
//             <a href="#blog" className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm">
//               <span className="text-teal-400">02.</span> About
//             </a>
//             <a href="#uses" className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm">
//               <span className="text-teal-400">03.</span> Contact
//             </a>
//             <a href="#music" className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm">
//               <span className="text-teal-400">04.</span> Skills
//             </a>
//             <a href="#resume" className="border border-teal-400 text-teal-400 px-4 py-2 rounded font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300">
//               Resume
//             </a>
//           </div>

//           {/* Mobile Menu Button */}
//           <button className="md:hidden text-teal-400">
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//             </svg>
//           </button>
//         </div>
//       </nav>

//       {/* Fixed Left Side - Social Links */}
//       <div className="fixed left-8 bottom-0 z-40 hidden md:block">
//         <div className="flex flex-col items-center">
//           <div className="flex flex-col space-y-5 mb-8">
//             <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Github size={20} />
//             </a>
//             <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Linkedin size={20} />
//             </a>
//             <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Instagram size={20} />
//             </a>
//             <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Twitter size={20} />
//             </a>
//             <a href="mailto:contact@ayush.com" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Mail size={20} />
//             </a>
//             <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Facebook size={20} />
//             </a>
//           </div>
//           {/* Vertical Line */}
//           <div className="w-px h-32 bg-gray-600"></div>
//         </div>
//       </div>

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
//                 <p>
//                   I'm a <span className="text-teal-400">developer</span> and a passionate <span className="text-teal-400">photographer</span>.
//                 </p>
//                 <p>
//                   I often <span className="text-teal-400">write</span> blogs and occasionally design things.
//                 </p>
//                 <p>
//                   Mobile App Lead at <span className="text-teal-400">Leap Wallet</span>.
//                 </p>
//               </div>
              
//               {/* CTA Button */}
//               <div className="mt-8 md:mt-12 lg:mt-16">
//                 <a href="#contact" className="inline-block border border-teal-400 text-teal-400 px-6 md:px-8 py-3 md:py-4 rounded font-mono text-sm md:text-base hover:bg-teal-400 hover:text-slate-900 transition-all duration-300">
//                   Hire Me
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>


//         <div>
//           <About></About>
//         </div>
        
//         <div>
//           <Skills></Skills>
//         </div>
//         <div>
//           <Projects></Projects>
//         </div>
//         <div>
//          <WorkExperience></WorkExperience>
//         </div>
//         <div>
//          <Education></Education>
//         </div>

//         <div>
//           <ContactSection></ContactSection>
//         </div>
//       </main>
//     </div>
//   );
// }


// import React from 'react';
// import { Github, Linkedin, Instagram, Twitter, Mail, Facebook, Contact } from 'lucide-react';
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
//       {/* Fixed Navigation Bar */}
//       <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm" style={{ backgroundColor: 'rgba(10, 25, 47, 0.95)' }}>
//         <div className="flex justify-between items-center px-6 lg:px-12 py-4">
//           {/* Logo */}
//           <div className="text-2xl font-bold text-teal-400 font-mono">
//             Ayush
//           </div>
          
//           {/* Navigation Links */}
//           <div className="hidden md:flex items-center space-x-8">
//             <button 
//               onClick={() => scrollToSection('projects')} 
//               className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
//             >
//               <span className="text-teal-400">01.</span> Projects
//             </button>
//             <button 
//               onClick={() => scrollToSection('about')} 
//               className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
//             >
//               <span className="text-teal-400">02.</span> About
//             </button>
//             <button 
//               onClick={() => scrollToSection('contact')} 
//               className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
//             >
//               <span className="text-teal-400">03.</span> Contact
//             </button>
//             <button 
//               onClick={() => scrollToSection('skills')} 
//               className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
//             >
//               <span className="text-teal-400">04.</span> Skills
//             </button>
//             <a href="#resume" className="border border-teal-400 text-teal-400 px-4 py-2 rounded font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300">
//               Resume
//             </a>
//           </div>

//           {/* Mobile Menu Button */}
//           <button className="md:hidden text-teal-400">
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//             </svg>
//           </button>
//         </div>
//       </nav>

//       {/* Fixed Left Side - Social Links */}
//       <div className="fixed left-8 bottom-0 z-40 hidden md:block">
//         <div className="flex flex-col items-center">
//           <div className="flex flex-col space-y-5 mb-8">
//             <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Github size={20} />
//             </a>
//             <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Linkedin size={20} />
//             </a>
//             <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Instagram size={20} />
//             </a>
//             <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Twitter size={20} />
//             </a>
//             <a href="mailto:contact@ayush.com" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Mail size={20} />
//             </a>
//             <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
//               <Facebook size={20} />
//             </a>
//           </div>
//           {/* Vertical Line */}
//           <div className="w-px h-32 bg-gray-600"></div>
//         </div>
//       </div>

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
//                 <p>
//                   I'm a <span className="text-teal-400">developer</span> and a passionate <span className="text-teal-400">photographer</span>.
//                 </p>
//                 <p>
//                   I often <span className="text-teal-400">write</span> blogs and occasionally design things.
//                 </p>
//                 <p>
//                   Mobile App Lead at <span className="text-teal-400">Leap Wallet</span>.
//                 </p>
//               </div>
              
//               {/* CTA Button */}
//               <div className="mt-8 md:mt-12 lg:mt-16">
//                 <button 
//                   onClick={() => scrollToSection('contact')} 
//                   className="inline-block border border-teal-400 text-teal-400 px-6 md:px-8 py-3 md:py-4 rounded font-mono text-sm md:text-base hover:bg-teal-400 hover:text-slate-900 transition-all duration-300 cursor-pointer"
//                 >
//                   Hire Me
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



// import React from 'react';
// import { Github, Linkedin, Instagram, Twitter, Mail, Facebook, Contact } from 'lucide-react';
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
//       {/* Fixed Navigation Bar */}
//       <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm" style={{ backgroundColor: 'rgba(10, 25, 47, 0.95)' }}>
//         <div className="flex justify-between items-center px-6 lg:px-12 py-4">
//           {/* Logo */}
//           <div className="text-2xl font-bold text-teal-400 font-mono hover:scale-110 transition-transform duration-300 cursor-pointer">
//             {"Ayush"}
//           </div>
          
//           {/* Navigation Links */}
//           <div className="hidden md:flex items-center space-x-8">
//             <button 
//               onClick={() => scrollToSection('projects')} 
//               className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
//             >
//               <span className="text-teal-400">01.</span> Projects
//             </button>
//             <button 
//               onClick={() => scrollToSection('about')} 
//               className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
//             >
//               <span className="text-teal-400">02.</span> About
//             </button>
//             <button 
//               onClick={() => scrollToSection('contact')} 
//               className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
//             >
//               <span className="text-teal-400">03.</span> Contact
//             </button>
//             <button 
//               onClick={() => scrollToSection('skills')} 
//               className="text-gray-300 hover:text-teal-400 transition-colors font-mono text-sm cursor-pointer"
//             >
//               <span className="text-teal-400">04.</span> Skills
//             </button>
//             <a href="#resume" className="border border-teal-400 text-teal-400 px-4 py-2 rounded font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300">
//               Resume
//             </a>
//           </div>

//           {/* Mobile Menu Button */}
//           <button className="md:hidden text-teal-400">
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//             </svg>
//           </button>
//         </div>
//       </nav>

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
//                 <p>
//                   I'm a <span className="text-teal-400">developer</span> and a passionate <span className="text-teal-400">photographer</span>.
//                 </p>
//                 <p>
//                   I often <span className="text-teal-400">write</span> blogs and occasionally design things.
//                 </p>
//                 <p>
//                   Mobile App Lead at <span className="text-teal-400">Leap Wallet</span>.
//                 </p>
//               </div>
              
//               {/* CTA Button */}
//               <div className="mt-8 md:mt-12 lg:mt-16">
//                 <button 
//                   onClick={() => scrollToSection('contact')} 
//                   className="inline-block border border-teal-400 text-teal-400 px-6 md:px-8 py-3 md:py-4 rounded font-mono text-sm md:text-base hover:bg-teal-400 hover:text-slate-900 transition-all duration-300 cursor-pointer"
//                 >
//                   Hire Me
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






















import React from 'react';
import { Github, Linkedin, Instagram, Twitter, Mail, Facebook } from 'lucide-react';
import Navbar from './Navbar';
import About from './About';
import Skills from './Skills';
import Projects from './Projects';
import WorkExperience from './WorkExperience';
import Education from './Education';
import ContactSection from './ContactSection';

export default function PortfolioHero() {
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

  return (
    <div className="min-h-screen text-white relative" style={{ backgroundColor: '#0A192F' }}>
      {/* Navbar Component */}
      <Navbar scrollToSection={scrollToSection} />

      {/* Fixed Left Side - Social Links */}
      <div className="fixed left-8 bottom-0 z-40 hidden md:block">
  <div className="flex flex-col items-center">
    <div className="flex flex-col space-y-5 mb-8">
      <a
        href="https://github.com/AyushPandey2412"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300"
      >
        <Github size={20} />
      </a>
      <a
        href="https://www.linkedin.com/in/ayush-pandey-829752260/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300"
      >
        <Linkedin size={20} />
      </a>
      <a
        href="#"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300"
      >
        <Instagram size={20} />
      </a>
      <a
        href="#"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300"
      >
        <Twitter size={20} />
      </a>
      <a
        href="mailto:ayushpandey5248@gmail.com"
        className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300"
      >
        <Mail size={20} />
      </a>
      <a
        href="#"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300"
      >
        <Facebook size={20} />
      </a>
    </div>
    {/* Vertical Line */}
    <div className="w-px h-32 bg-gray-600"></div>
  </div>
</div>

      {/* Fixed Right Side - Vertical Text */}
      <div className="fixed right-8 bottom-0 z-40 hidden md:block">
        <div className="flex flex-col items-center h-full">
          <div className="mb-8" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
            <a href="mailto:up.shrikrishnayajadavetu@example.com" className="text-gray-500 hover:text-teal-400 transition-colors text-sm font-mono tracking-widest">
              Ayush Pandey
            </a>
          </div>
          {/* Vertical Line */}
          <div className="w-px h-32 bg-gray-600"></div>
        </div>
      </div>

      {/* Main Scrollable Content */}
      <main className="pt-16">
        <div className="min-h-screen flex items-start px-6 lg:px-12 pt-12">
          <div className="w-full max-w-7xl mx-auto">
            <div className="ml-0 md:ml-16 lg:ml-24 xl:ml-32">
              {/* Greeting */}
              <p className="text-teal-400 text-sm md:text-base lg:text-lg mb-4 md:mb-6 lg:ml-4 lg:mb-2  ml-2.5  font-mono">
                &lt; Hello /&gt; I am
              </p>
              
              {/* Name */}
              <h1 className="mb-4" style={{ 
                fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, BlinkMacSystemFont, Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif',
                fontSize: window.innerWidth < 768 ? '48px' : '80px',
                lineHeight: window.innerWidth < 768 ? '52px' : '88px',
                color: '#E6F1FF',
                fontWeight: '600'
              }}>
                Ayush Pandey
              </h1>
              
              {/* Tagline */}
              <h2 className="text-2xl md:text-4xl lg:text-6xl xl:text-5xl font-semibold text-gray-500 mb-6 md:mb-8 lg:mb-12 leading-tight" style={{ fontFamily: 'Calibri, sans-serif' }}>
                I build things for the web & mobile.
              </h2>
              
              {/* Description */}
              <div className="space-y-4 md:space-y-5 text-gray-300 text-base md:text-lg lg:text-lg max-w-2xl leading-relaxed" style={{ fontFamily: 'Calibri, sans-serif', fontWeight: '600' }}>
              <p>
                I'm a <span className="text-teal-400">full-stack developer</span> who enjoys building things that live on the internet.
              </p>
              <p>
                I focus on writing <span className="text-teal-400">clean</span>, <span className="text-teal-400">scalable</span>, and <span className="text-teal-400">real-time</span> applications using modern web technologies.
              </p>
              <p>
                I’m deeply interested in <span className="text-teal-400">problem-solving</span>, <span className="text-teal-400">learning new stacks</span>, and crafting smooth user experiences.
              </p>
              </div>

              {/* CTA Button */}
              <div className="mt-8 md:mt-12 lg:mt-16">
                <button 
                  onClick={() => scrollToSection('contact')} 
                  className="inline-block border border-teal-400 text-teal-400 px-6 md:px-8 py-3 md:py-4 rounded font-mono text-sm md:text-base hover:bg-teal-400 hover:text-slate-900 transition-all duration-300 cursor-pointer"
                >
                  Let's Work Together
                </button>
              </div>
            </div>
          </div>
        </div>

        <div id="about">
          <About></About>
        </div>
        
        <div id="skills">
          <Skills></Skills>
        </div>
        <div id="projects">
          <Projects></Projects>
        </div>
        <div id="work-experience">
         <WorkExperience></WorkExperience>
        </div>
        <div id="education">
         <Education></Education>
        </div>

        <div id="contact">
          <ContactSection></ContactSection>
        </div>
      </main>
    </div>
  );
}