// import React, { useState, useEffect } from 'react';
// import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

// export default function Projects() {
//   const [animatedIn, setAnimatedIn] = useState(false);
//   const [hoveredProject, setHoveredProject] = useState(null);

//   useEffect(() => {
//     const timer = setTimeout(() => setAnimatedIn(true), 300);
//     return () => clearTimeout(timer);
//   }, []);

//   const projects = [
//     {
//       id: 1,
//       title: "Scriptified",
//       category: "Featured Project",
//       description: "A blazing fast Progressive Web App built in Next.JS and Tailwind CSS. Built for publishing our curated weekly newsletters on JavaScript & React.",
//       longDescription: "Insightful tips, tools, resources & more on React and JavaScript",
//       website: "scriptified.dev",
//       technologies: ["NextJS", "Tailwind CSS", "TypeScript", "Strapi", "React"],
//       githubUrl: "#",
//       liveUrl: "#",
//       imageUrl: null // Placeholder for image
//     },
//     {
//       id: 2,
//       title: "E-Commerce Platform",
//       category: "Featured Project",
//       description: "A full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard. Built with modern technologies for optimal performance.",
//       longDescription: "Complete online shopping experience with advanced features",
//       website: "ecommerce-demo.dev",
//       technologies: ["React", "Node.js", "MongoDB", "Socket.io", "Redux"],
//       githubUrl: "#",
//       liveUrl: "#",
//       imageUrl: null
//     },
//     {
//       id: 3,
//       title: "Task Management App",
//       category: "Featured Project", 
//       description: "A collaborative task management application with real-time updates, team collaboration features, and advanced project tracking capabilities.",
//       longDescription: "Streamline your workflow with intelligent task organization",
//       website: "taskflow-pro.dev",
//       technologies: ["React Native", "Express.js", "PostgreSQL", "WebRTC", "Redux"],
//       githubUrl: "#",
//       liveUrl: "#",
//       imageUrl: null
//     },
//     {
//       id: 4,
//       title: "Social Media Dashboard",
//       category: "Featured Project",
//       description: "A comprehensive social media analytics dashboard that aggregates data from multiple platforms with beautiful visualizations and actionable insights.",
//       longDescription: "Powerful analytics and insights for social media management",
//       website: "socialdash.dev",
//       technologies: ["React", "PHP", "MySQL", "Docker", "AWS"],
//       githubUrl: "#",
//       liveUrl: "#",
//       imageUrl: null
//     }
//   ];

//   return (
//     <div className="min-h-screen text-white relative" style={{ backgroundColor: '#0A192F' }}>
//       {/* Background Pattern */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
//         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-400 rounded-full blur-3xl"></div>
//         <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
//       </div>

//       <div className="relative z-10 px-6 lg:px-12 py-20">
//         <div className="max-w-7xl mx-auto">
//           {/* Section Header */}
//           <div className={`mb-20 transition-all duration-1000 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
//             <p className="text-teal-400 text-sm md:text-base font-mono mb-4">
//               &lt; 03. Featured Projects /&gt;
//             </p>
//             <h2 
//               className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-6"
//               style={{ 
//                 fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, sans-serif',
//                 color: '#E6F1FF'
//               }}
//             >
//               Some Things I've Built
//             </h2>
//           </div>

//           {/* Projects List */}
//           <div className="space-y-32">
//             {projects.map((project, index) => (
//               <div
//                 key={project.id}
//                 className={`relative transition-all duration-1000 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
//                 style={{ animationDelay: `${index * 200}ms` }}
//                 onMouseEnter={() => setHoveredProject(project.id)}
//                 onMouseLeave={() => setHoveredProject(null)}
//               >
//                 {/* Project Container */}
//                 <div className="relative">
//                   {index % 2 === 0 ? (
//                     // Even projects: Image left, Content right
//                     <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
//                       {/* Image */}
//                       <div className="lg:col-span-7">
//                         <div className="relative group">
//                           <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300">
//                             {project.imageUrl ? (
//                               <img 
//                                 src={project.imageUrl} 
//                                 alt={project.title}
//                                 className="w-full h-64 md:h-80 lg:h-96 object-cover"
//                               />
//                             ) : (
//                               <div className="w-full h-64 md:h-80 lg:h-96 bg-gradient-to-br from-gray-700/50 to-gray-800/50 flex items-center justify-center relative overflow-hidden">
//                                 <div className="absolute inset-0 opacity-20">
//                                   <svg className="w-full h-full" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
//                                     <defs>
//                                       <pattern id={`topo-${project.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
//                                         <path d="M0 20c10-5 20-5 30 0s20 5 30 0M0 40c10-5 20-5 30 0s20 5 30 0" 
//                                               stroke="currentColor" strokeWidth="0.5" fill="none"/>
//                                       </pattern>
//                                     </defs>
//                                     <rect width="100%" height="100%" fill={`url(#topo-${project.id})`}/>
//                                   </svg>
//                                 </div>
//                                 <div className="text-6xl text-gray-500/50">
//                                   <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//                                     <polyline points="9,18 15,12 9,6"/>
//                                     <polyline points="15,18 21,12 15,6"/>
//                                     <polyline points="3,18 9,12 3,6"/>
//                                   </svg>
//                                 </div>
//                                 <div className="absolute bottom-4 left-4 right-4">
//                                   <h3 className="text-2xl md:text-3xl font-bold text-white/80" style={{ fontFamily: 'Calibre, sans-serif' }}>
//                                     {project.title}
//                                   </h3>
//                                   <p className="text-gray-300/60 text-sm mt-1">{project.longDescription}</p>
//                                   <p className="text-teal-400/80 text-lg font-mono mt-2">{project.website}</p>
//                                 </div>
//                               </div>
//                             )}
//                             <div className="absolute inset-0 bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                           </div>
//                         </div>
//                       </div>
                      
//                       {/* Content */}
//                       <div className="lg:col-span-5 text-right">
//                         <p className="text-teal-400 text-sm font-mono mb-2">{project.category}</p>
//                         <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-6 hover:text-teal-400 transition-colors duration-300" 
//                             style={{ fontFamily: 'Calibre, sans-serif', color: '#E6F1FF' }}>
//                           {project.title}
//                         </h3>
//                         <div className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-6 mb-6 border border-gray-700/30 hover:border-teal-400/30 transition-all duration-300">
//                           <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Calibri, sans-serif' }}>
//                             {project.description}
//                           </p>
//                         </div>
//                         <div className="flex flex-wrap gap-3 mb-8 justify-end">
//                           {project.technologies.map((tech, techIndex) => (
//                             <span key={techIndex} className="text-sm font-mono text-gray-300 hover:text-teal-400 transition-colors duration-300">
//                               {tech}
//                             </span>
//                           ))}
//                         </div>
//                         <div className="flex items-center space-x-6 justify-end">
//                           <a href={project.githubUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="GitHub Repository">
//                             <Github size={24} />
//                           </a>
//                           <a href={project.liveUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="Live Demo">
//                             <ExternalLink size={24} />
//                           </a>
//                         </div>
//                       </div>
//                     </div>
//                   ) : (
//                     // Odd projects: Content left, Image right  
//                     <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
//                       {/* Content */}
//                       <div className="lg:col-span-5 text-left">
//                         <p className="text-teal-400 text-sm font-mono mb-2">{project.category}</p>
//                         <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-6 hover:text-teal-400 transition-colors duration-300" 
//                             style={{ fontFamily: 'Calibre, sans-serif', color: '#E6F1FF' }}>
//                           {project.title}
//                         </h3>
//                         <div className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-6 mb-6 border border-gray-700/30 hover:border-teal-400/30 transition-all duration-300">
//                           <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Calibri, sans-serif' }}>
//                             {project.description}
//                           </p>
//                         </div>
//                         <div className="flex flex-wrap gap-3 mb-8 justify-start">
//                           {project.technologies.map((tech, techIndex) => (
//                             <span key={techIndex} className="text-sm font-mono text-gray-300 hover:text-teal-400 transition-colors duration-300">
//                               {tech}
//                             </span>
//                           ))}
//                         </div>
//                         <div className="flex items-center space-x-6 justify-start">
//                           <a href={project.githubUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="GitHub Repository">
//                             <Github size={24} />
//                           </a>
//                           <a href={project.liveUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="Live Demo">
//                             <ExternalLink size={24} />
//                           </a>
//                         </div>
//                       </div>
                      
//                       {/* Image */}
//                       <div className="lg:col-span-7">
//                         <div className="relative group">
//                           <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300">
//                             {project.imageUrl ? (
//                               <img 
//                                 src={project.imageUrl} 
//                                 alt={project.title}
//                                 className="w-full h-64 md:h-80 lg:h-96 object-cover"
//                               />
//                             ) : (
//                               <div className="w-full h-64 md:h-80 lg:h-96 bg-gradient-to-br from-gray-700/50 to-gray-800/50 flex items-center justify-center relative overflow-hidden">
//                                 <div className="absolute inset-0 opacity-20">
//                                   <svg className="w-full h-full" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
//                                     <defs>
//                                       <pattern id={`topo-${project.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
//                                         <path d="M0 20c10-5 20-5 30 0s20 5 30 0M0 40c10-5 20-5 30 0s20 5 30 0" 
//                                               stroke="currentColor" strokeWidth="0.5" fill="none"/>
//                                       </pattern>
//                                     </defs>
//                                     <rect width="100%" height="100%" fill={`url(#topo-${project.id})`}/>
//                                   </svg>
//                                 </div>
//                                 <div className="text-6xl text-gray-500/50">
//                                   <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//                                     <polyline points="9,18 15,12 9,6"/>
//                                     <polyline points="15,18 21,12 15,6"/>
//                                     <polyline points="3,18 9,12 3,6"/>
//                                   </svg>
//                                 </div>
//                                 <div className="absolute bottom-4 left-4 right-4">
//                                   <h3 className="text-2xl md:text-3xl font-bold text-white/80" style={{ fontFamily: 'Calibre, sans-serif' }}>
//                                     {project.title}
//                                   </h3>
//                                   <p className="text-gray-300/60 text-sm mt-1">{project.longDescription}</p>
//                                   <p className="text-teal-400/80 text-lg font-mono mt-2">{project.website}</p>
//                                 </div>
//                               </div>
//                             )}
//                             <div className="absolute inset-0 bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>

//                 {/* Remove the old content section that was causing duplication */}
//                 <div style={{ display: 'none' }} className={`lg:col-span-5 ${
//                     index % 2 === 0 ? 'lg:col-start-8 lg:text-right' : 'lg:col-start-1 lg:text-left'
//                   }`}>

//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Bottom CTA */}
//           <div className={`text-center mt-32 transition-all duration-1000 delay-800 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
//             <p 
//               className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto leading-relaxed"
//               style={{ fontFamily: 'Calibri, sans-serif', fontWeight: '600' }}
//             >
//               Want to see more of my work? Check out my other projects and experiments.
//             </p>
//             <a 
//               href="#more-projects" 
//               className="inline-flex items-center border border-teal-400 text-teal-400 px-8 py-4 rounded-lg font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300 group hover:scale-105"
//             >
//               View All Projects
//               <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
//             </a>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// 2nd best

// import React, { useState, useEffect } from 'react';
// import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

// export default function Projects() {
//   const [animatedIn, setAnimatedIn] = useState(false);
//   const [hoveredProject, setHoveredProject] = useState(null);

//   useEffect(() => {
//     const timer = setTimeout(() => setAnimatedIn(true), 300);
//     return () => clearTimeout(timer);
//   }, []);

//   const projects = [
//     {
//       id: 1,
//       title: "Scriptified",
//       description: "A blazing fast Progressive Web App built in Next.JS and Tailwind CSS. Built for publishing our curated weekly newsletters on JavaScript & React.",
//       longDescription: "Insightful tips, tools, resources & more on React and JavaScript",
//       website: "scriptified.dev",
//       technologies: ["NextJS", "Tailwind CSS", "TypeScript", "Strapi", "React"],
//       githubUrl: "#",
//       liveUrl: "#",
//       imageUrl: null // Placeholder for image
//     },
//     {
//       id: 2,
//       title: "E-Commerce Platform",
//       description: "A full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard. Built with modern technologies for optimal performance.",
//       longDescription: "Complete online shopping experience with advanced features",
//       website: "ecommerce-demo.dev",
//       technologies: ["React", "Node.js", "MongoDB", "Socket.io", "Redux"],
//       githubUrl: "#",
//       liveUrl: "#",
//       imageUrl: null
//     },
//     {
//       id: 3,
//       title: "Task Management App",
//       description: "A collaborative task management application with real-time updates, team collaboration features, and advanced project tracking capabilities.",
//       longDescription: "Streamline your workflow with intelligent task organization",
//       website: "taskflow-pro.dev",
//       technologies: ["React Native", "Express.js", "PostgreSQL", "WebRTC", "Redux"],
//       githubUrl: "#",
//       liveUrl: "#",
//       imageUrl: null
//     },
//     {
//       id: 4,
//       title: "Social Media Dashboard",
//       description: "A comprehensive social media analytics dashboard that aggregates data from multiple platforms with beautiful visualizations and actionable insights.",
//       longDescription: "Powerful analytics and insights for social media management",
//       website: "socialdash.dev",
//       technologies: ["React", "PHP", "MySQL", "Docker", "AWS"],
//       githubUrl: "#",
//       liveUrl: "#",
//       imageUrl: null
//     }
//   ];

//   return (
//     <div className="min-h-screen text-white relative" style={{ backgroundColor: '#0A192F' }}>
//       {/* Background Pattern */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
//         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-400 rounded-full blur-3xl"></div>
//         <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
//       </div>

//       <div className="relative z-10 px-6 lg:px-12 py-20">
//         <div className="max-w-7xl mx-auto">
//           {/* Section Header */}
//           <div className={`mb-20 transition-all duration-1000 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
//             <p className="text-teal-400 text-sm md:text-base font-mono mb-4">
//               &lt; 03. Featured Projects /&gt;
//             </p>
//             <h2 
//               className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-6"
//               style={{ 
//                 fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, sans-serif',
//                 color: '#E6F1FF'
//               }}
//             >
//               Some Things I've Built
//             </h2>
//           </div>

//           {/* Projects List */}
//           <div className="space-y-32">
//             {projects.map((project, index) => (
//               <div
//                 key={project.id}
//                 className={`relative transition-all duration-1000 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
//                 style={{ animationDelay: `${index * 200}ms` }}
//                 onMouseEnter={() => setHoveredProject(project.id)}
//                 onMouseLeave={() => setHoveredProject(null)}
//               >
//                 {/* Project Container */}
//                 <div className="relative">
//                   {/* Responsive Layout: Simple for mobile, alternating for desktop */}
//                   <div className="block lg:hidden">
//                     {/* Mobile Layout - Simple stacked design */}
//                     <div className="space-y-6">
//                       {/* Image */}
//                       <div className="relative group">
//                         <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300">
//                           {project.imageUrl ? (
//                             <img 
//                               src={project.imageUrl} 
//                               alt={project.title}
//                               className="w-full h-48 sm:h-56 object-cover"
//                             />
//                           ) : (
//                             <div className="w-full h-48 sm:h-56 bg-gradient-to-br from-gray-700/50 to-gray-800/50 flex items-center justify-center relative overflow-hidden">
//                               <div className="absolute inset-0 opacity-20">
//                                 <svg className="w-full h-full" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
//                                   <defs>
//                                     <pattern id={`topo-mobile-${project.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
//                                       <path d="M0 20c10-5 20-5 30 0s20 5 30 0M0 40c10-5 20-5 30 0s20 5 30 0" 
//                                             stroke="currentColor" strokeWidth="0.5" fill="none"/>
//                                     </pattern>
//                                   </defs>
//                                   <rect width="100%" height="100%" fill={`url(#topo-mobile-${project.id})`}/>
//                                 </svg>
//                               </div>
//                               <div className="text-4xl text-gray-500/50">
//                                 <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//                                   <polyline points="9,18 15,12 9,6"/>
//                                   <polyline points="15,18 21,12 15,6"/>
//                                   <polyline points="3,18 9,12 3,6"/>
//                                 </svg>
//                               </div>
//                               <div className="absolute bottom-3 left-3 right-3">
//                                 <h3 className="text-lg sm:text-xl font-bold text-white/80" style={{ fontFamily: 'Calibre, sans-serif' }}>
//                                   {project.title}
//                                 </h3>
//                                 <p className="text-gray-300/60 text-xs mt-1">{project.longDescription}</p>
//                                 <p className="text-teal-400/80 text-sm font-mono mt-1">{project.website}</p>
//                               </div>
//                             </div>
//                           )}
//                           <div className="absolute inset-0 bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                         </div>
//                       </div>
                      
//                       {/* Content */}
//                       <div className="text-left">
//                         <p className="text-teal-400 text-sm font-mono mb-2">{project.category}</p>
//                         <h3 className="text-xl sm:text-2xl font-semibold mb-4 hover:text-teal-400 transition-colors duration-300" 
//                             style={{ fontFamily: 'Calibre, sans-serif', color: '#E6F1FF' }}>
//                           {project.title}
//                         </h3>
//                         <div className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-4 sm:p-5 mb-5 border border-gray-700/30 hover:border-teal-400/30 transition-all duration-300">
//                           <p className="text-gray-300 leading-relaxed text-sm sm:text-base" style={{ fontFamily: 'Calibri, sans-serif' }}>
//                             {project.description}
//                           </p>
//                         </div>
//                         <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 justify-start">
//                           {project.technologies.map((tech, techIndex) => (
//                             <span key={techIndex} className="text-xs sm:text-sm font-mono text-gray-300 hover:text-teal-400 transition-colors duration-300">
//                               {tech}
//                             </span>
//                           ))}
//                         </div>
//                         <div className="flex items-center space-x-5 justify-start">
//                           <a href={project.githubUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="GitHub Repository">
//                             <Github size={20} />
//                           </a>
//                           <a href={project.liveUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="Live Demo">
//                             <ExternalLink size={20} />
//                           </a>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Desktop Layout - Alternating design */}
//                   <div className="hidden lg:block">
//                     {index % 2 === 0 ? (
//                       // Even projects: Image left, Content right
//                       <div className="grid grid-cols-12 gap-8 items-center">
//                         {/* Image */}
//                         <div className="col-span-7">
//                           <div className="relative group">
//                             <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300">
//                               {project.imageUrl ? (
//                                 <img 
//                                   src={project.imageUrl} 
//                                   alt={project.title}
//                                   className="w-full h-96 object-cover"
//                                 />
//                               ) : (
//                                 <div className="w-full h-96 bg-gradient-to-br from-gray-700/50 to-gray-800/50 flex items-center justify-center relative overflow-hidden">
//                                   <div className="absolute inset-0 opacity-20">
//                                     <svg className="w-full h-full" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
//                                       <defs>
//                                         <pattern id={`topo-${project.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
//                                           <path d="M0 20c10-5 20-5 30 0s20 5 30 0M0 40c10-5 20-5 30 0s20 5 30 0" 
//                                                 stroke="currentColor" strokeWidth="0.5" fill="none"/>
//                                         </pattern>
//                                       </defs>
//                                       <rect width="100%" height="100%" fill={`url(#topo-${project.id})`}/>
//                                     </svg>
//                                   </div>
//                                   <div className="text-6xl text-gray-500/50">
//                                     <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//                                       <polyline points="9,18 15,12 9,6"/>
//                                       <polyline points="15,18 21,12 15,6"/>
//                                       <polyline points="3,18 9,12 3,6"/>
//                                     </svg>
//                                   </div>
//                                   <div className="absolute bottom-4 left-4 right-4">
//                                     <h3 className="text-2xl md:text-3xl font-bold text-white/80" style={{ fontFamily: 'Calibre, sans-serif' }}>
//                                       {project.title}
//                                     </h3>
//                                     <p className="text-gray-300/60 text-sm mt-1">{project.longDescription}</p>
//                                     <p className="text-teal-400/80 text-lg font-mono mt-2">{project.website}</p>
//                                   </div>
//                                 </div>
//                               )}
//                               <div className="absolute inset-0 bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                             </div>
//                           </div>
//                         </div>
                        
//                         {/* Content */}
//                         <div className="col-span-5 text-right">
//                           <p className="text-teal-400 text-sm font-mono mb-2">{project.category}</p>
//                           <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-6 hover:text-teal-400 transition-colors duration-300" 
//                               style={{ fontFamily: 'Calibre, sans-serif', color: '#E6F1FF' }}>
//                             {project.title}
//                           </h3>
//                           <div className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-6 mb-6 border border-gray-700/30 hover:border-teal-400/30 transition-all duration-300">
//                             <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Calibri, sans-serif' }}>
//                               {project.description}
//                             </p>
//                           </div>
//                           <div className="flex flex-wrap gap-3 mb-8 justify-end">
//                             {project.technologies.map((tech, techIndex) => (
//                               <span key={techIndex} className="text-sm font-mono text-gray-300 hover:text-teal-400 transition-colors duration-300">
//                                 {tech}
//                               </span>
//                             ))}
//                           </div>
//                           <div className="flex items-center space-x-6 justify-end">
//                             <a href={project.githubUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="GitHub Repository">
//                               <Github size={24} />
//                             </a>
//                             <a href={project.liveUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="Live Demo">
//                               <ExternalLink size={24} />
//                             </a>
//                           </div>
//                         </div>
//                       </div>
//                     ) : (
//                       // Odd projects: Content left, Image right  
//                       <div className="grid grid-cols-12 gap-8 items-center">
//                         {/* Content */}
//                         <div className="col-span-5 text-left">
//                           <p className="text-teal-400 text-sm font-mono mb-2">{project.category}</p>
//                           <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-6 hover:text-teal-400 transition-colors duration-300" 
//                               style={{ fontFamily: 'Calibre, sans-serif', color: '#E6F1FF' }}>
//                             {project.title}
//                           </h3>
//                           <div className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-6 mb-6 border border-gray-700/30 hover:border-teal-400/30 transition-all duration-300">
//                             <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Calibri, sans-serif' }}>
//                               {project.description}
//                             </p>
//                           </div>
//                           <div className="flex flex-wrap gap-3 mb-8 justify-start">
//                             {project.technologies.map((tech, techIndex) => (
//                               <span key={techIndex} className="text-sm font-mono text-gray-300 hover:text-teal-400 transition-colors duration-300">
//                                 {tech}
//                               </span>
//                             ))}
//                           </div>
//                           <div className="flex items-center space-x-6 justify-start">
//                             <a href={project.githubUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="GitHub Repository">
//                               <Github size={24} />
//                             </a>
//                             <a href={project.liveUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="Live Demo">
//                               <ExternalLink size={24} />
//                             </a>
//                           </div>
//                         </div>
                        
//                         {/* Image */}
//                         <div className="col-span-7">
//                           <div className="relative group">
//                             <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300">
//                               {project.imageUrl ? (
//                                 <img 
//                                   src={project.imageUrl} 
//                                   alt={project.title}
//                                   className="w-full h-96 object-cover"
//                                 />
//                               ) : (
//                                 <div className="w-full h-96 bg-gradient-to-br from-gray-700/50 to-gray-800/50 flex items-center justify-center relative overflow-hidden">
//                                   <div className="absolute inset-0 opacity-20">
//                                     <svg className="w-full h-full" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
//                                       <defs>
//                                         <pattern id={`topo-${project.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
//                                           <path d="M0 20c10-5 20-5 30 0s20 5 30 0M0 40c10-5 20-5 30 0s20 5 30 0" 
//                                                 stroke="currentColor" strokeWidth="0.5" fill="none"/>
//                                         </pattern>
//                                       </defs>
//                                       <rect width="100%" height="100%" fill={`url(#topo-${project.id})`}/>
//                                     </svg>
//                                   </div>
//                                   <div className="text-6xl text-gray-500/50">
//                                     <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//                                       <polyline points="9,18 15,12 9,6"/>
//                                       <polyline points="15,18 21,12 15,6"/>
//                                       <polyline points="3,18 9,12 3,6"/>
//                                     </svg>
//                                   </div>
//                                   <div className="absolute bottom-4 left-4 right-4">
//                                     <h3 className="text-2xl md:text-3xl font-bold text-white/80" style={{ fontFamily: 'Calibre, sans-serif' }}>
//                                       {project.title}
//                                     </h3>
//                                     <p className="text-gray-300/60 text-sm mt-1">{project.longDescription}</p>
//                                     <p className="text-teal-400/80 text-lg font-mono mt-2">{project.website}</p>
//                                   </div>
//                                 </div>
//                               )}
//                               <div className="absolute inset-0 bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// import React, { useState, useEffect } from 'react';
// import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

// export default function Projects() {
//   const [animatedIn, setAnimatedIn] = useState(false);
//   const [hoveredProject, setHoveredProject] = useState(null);

//   useEffect(() => {
//     const timer = setTimeout(() => setAnimatedIn(true), 300);
//     return () => clearTimeout(timer);
//   }, []);

//   const projects = [
//     {
//       id: 1,
//       title: "Scriptified",
//       description: "A blazing fast Progressive Web App built in Next.JS and Tailwind CSS. Built for publishing our curated weekly newsletters on JavaScript & React.",
//       longDescription: "Insightful tips, tools, resources & more on React and JavaScript",
//       website: "scriptified.dev",
//       technologies: ["NextJS", "Tailwind CSS", "TypeScript", "Strapi", "React"],
//       githubUrl: "#",
//       liveUrl: "#",
//       imageUrl: null // Placeholder for image
//     },
//     {
//       id: 2,
//       title: "E-Commerce Platform",
//       description: "A full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard. Built with modern technologies for optimal performance.",
//       longDescription: "Complete online shopping experience with advanced features",
//       website: "ecommerce-demo.dev",
//       technologies: ["React", "Node.js", "MongoDB", "Socket.io", "Redux"],
//       githubUrl: "#",
//       liveUrl: "#",
//       imageUrl: null
//     },
//     {
//       id: 3,
//       title: "Task Management App",
//       description: "A collaborative task management application with real-time updates, team collaboration features, and advanced project tracking capabilities.",
//       longDescription: "Streamline your workflow with intelligent task organization",
//       website: "taskflow-pro.dev",
//       technologies: ["React Native", "Express.js", "PostgreSQL", "WebRTC", "Redux"],
//       githubUrl: "#",
//       liveUrl: "#",
//       imageUrl: null
//     },
//     {
//       id: 4,
//       title: "Social Media Dashboard",
//       description: "A comprehensive social media analytics dashboard that aggregates data from multiple platforms with beautiful visualizations and actionable insights.",
//       longDescription: "Powerful analytics and insights for social media management",
//       website: "socialdash.dev",
//       technologies: ["React", "PHP", "MySQL", "Docker", "AWS"],
//       githubUrl: "#",
//       liveUrl: "#",
//       imageUrl: null
//     }
//   ];

//   return (
//     <div className="min-h-screen text-white relative" style={{ backgroundColor: '#0A192F' }}>
//       {/* Background Pattern */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
//         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-400 rounded-full blur-3xl"></div>
//         <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
//       </div>

//       <div className="relative z-10 px-6 lg:px-12 py-20">
//         <div className="max-w-7xl mx-auto">
//           {/* Section Header */}
//           <div className={`mb-20 transition-all duration-1000 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
//             <p className="text-teal-400 text-sm md:text-base font-mono mb-4">
//               &lt; 03.Projects /&gt;
//             </p>
//             {/* <h2 
//               className="text-lg md:text-5xl lg:text-6xl font-semibold mb-6"
//               style={{ 
//                 fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, sans-serif',
//                 color: '#E6F1FF'
//               }}
//             >
//               Some Things I've Built
//             </h2> */}
//           </div>

//           {/* Projects List */}
//           <div className="space-y-32">
//             {projects.map((project, index) => (
//               <div
//                 key={project.id}
//                 className={`relative transition-all duration-1000 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
//                 style={{ animationDelay: `${index * 200}ms` }}
//                 onMouseEnter={() => setHoveredProject(project.id)}
//                 onMouseLeave={() => setHoveredProject(null)}
//               >
//                 {/* Project Container */}
//                 <div className="relative">
//                   {/* Responsive Layout: Simple for mobile, alternating for desktop */}
//                   <div className="block lg:hidden">
//                     {/* Mobile Layout - Simple stacked design */}
//                     <div className="space-y-6">
//                       {/* Image */}
//                       <div className="relative group">
//                         <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300">
//                           {project.imageUrl ? (
//                             <div className="relative">
//                               <img 
//                                 src={project.imageUrl} 
//                                 alt={project.title}
//                                 className="w-full h-48 sm:h-56 object-cover"
//                               />
//                               <div className="absolute bottom-3 left-3 right-3">
//                                 <h3 className="text-lg sm:text-xl font-bold text-white/90 drop-shadow-lg" style={{ fontFamily: 'Calibre, sans-serif' }}>
//                                   {project.title}
//                                 </h3>
//                                 <p className="text-gray-200/80 text-xs mt-1 drop-shadow-md">{project.longDescription}</p>
//                                 <p className="text-teal-400/90 text-sm font-mono mt-1 drop-shadow-md">{project.website}</p>
//                               </div>
//                               <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
//                             </div>
//                           ) : (
//                             <div className="w-full h-48 sm:h-56 bg-gradient-to-br from-gray-700/50 to-gray-800/50 flex items-center justify-center relative overflow-hidden">
//                               <div className="absolute inset-0 opacity-20">
//                                 <svg className="w-full h-full" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
//                                   <defs>
//                                     <pattern id={`topo-mobile-${project.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
//                                       <path d="M0 20c10-5 20-5 30 0s20 5 30 0M0 40c10-5 20-5 30 0s20 5 30 0" 
//                                             stroke="currentColor" strokeWidth="0.5" fill="none"/>
//                                     </pattern>
//                                   </defs>
//                                   <rect width="100%" height="100%" fill={`url(#topo-mobile-${project.id})`}/>
//                                 </svg>
//                               </div>
//                               <div className="text-4xl text-gray-500/50">
//                                 <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//                                   <polyline points="9,18 15,12 9,6"/>
//                                   <polyline points="15,18 21,12 15,6"/>
//                                   <polyline points="3,18 9,12 3,6"/>
//                                 </svg>
//                               </div>
//                               <div className="absolute bottom-3 left-3 right-3">
//                                 <h3 className="text-lg sm:text-xl font-bold text-white/80" style={{ fontFamily: 'Calibre, sans-serif' }}>
//                                   {project.title}
//                                 </h3>
//                                 <p className="text-gray-300/60 text-xs mt-1">{project.longDescription}</p>
//                                 <p className="text-teal-400/80 text-sm font-mono mt-1">{project.website}</p>
//                               </div>
//                             </div>
//                           )}
//                           <div className="absolute inset-0 bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                         </div>
//                       </div>
                      
//                       {/* Content */}
//                       <div className="text-left">
//                         <p className="text-teal-400 text-sm font-mono mb-4">{project.category}</p>
//                         <div className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-4 sm:p-5 mb-5">
//                           <p className="text-gray-300 leading-relaxed text-sm sm:text-base" style={{ fontFamily: 'Calibri, sans-serif' }}>
//                             {project.description}
//                           </p>
//                         </div>
//                         <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 justify-start">
//                           {project.technologies.map((tech, techIndex) => (
//                             <span key={techIndex} className="text-xs sm:text-sm font-mono text-gray-300 hover:text-teal-400 transition-colors duration-300">
//                               {tech}
//                             </span>
//                           ))}
//                         </div>
//                         <div className="flex items-center space-x-5 justify-start">
//                           <a href={project.githubUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="GitHub Repository">
//                             <Github size={20} />
//                           </a>
//                           <a href={project.liveUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="Live Demo">
//                             <ExternalLink size={20} />
//                           </a>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Desktop Layout - Alternating design */}
//                   <div className="hidden lg:block">
//                     {index % 2 === 0 ? (
//                       // Even projects: Image left, Content right
//                       <div className="grid grid-cols-12 gap-8 items-center">
//                         {/* Image */}
//                         <div className="col-span-7">
//                           <div className="relative group">
//                             <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300">
//                               {project.imageUrl ? (
//                                 <div className="relative">
//                                   <img 
//                                     src={project.imageUrl} 
//                                     alt={project.title}
//                                     className="w-full h-96 object-cover"
//                                   />
//                                   <div className="absolute bottom-4 left-4 right-4">
//                                     <h3 className="text-2xl md:text-3xl font-bold text-white/90 drop-shadow-lg" style={{ fontFamily: 'Calibre, sans-serif' }}>
//                                       {project.title}
//                                     </h3>
//                                     <p className="text-gray-200/80 text-sm mt-1 drop-shadow-md">{project.longDescription}</p>
//                                     <p className="text-teal-400/90 text-lg font-mono mt-2 drop-shadow-md">{project.website}</p>
//                                   </div>
//                                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
//                                 </div>
//                               ) : (
//                                 <div className="w-full h-96 bg-gradient-to-br from-gray-700/50 to-gray-800/50 flex items-center justify-center relative overflow-hidden">
//                                   <div className="absolute inset-0 opacity-20">
//                                     <svg className="w-full h-full" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
//                                       <defs>
//                                         <pattern id={`topo-${project.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
//                                           <path d="M0 20c10-5 20-5 30 0s20 5 30 0M0 40c10-5 20-5 30 0s20 5 30 0" 
//                                                 stroke="currentColor" strokeWidth="0.5" fill="none"/>
//                                         </pattern>
//                                       </defs>
//                                       <rect width="100%" height="100%" fill={`url(#topo-${project.id})`}/>
//                                     </svg>
//                                   </div>
//                                   <div className="text-6xl text-gray-500/50">
//                                     <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//                                       <polyline points="9,18 15,12 9,6"/>
//                                       <polyline points="15,18 21,12 15,6"/>
//                                       <polyline points="3,18 9,12 3,6"/>
//                                     </svg>
//                                   </div>
//                                   <div className="absolute bottom-4 left-4 right-4">
//                                     <h3 className="text-2xl md:text-3xl font-bold text-white/80" style={{ fontFamily: 'Calibre, sans-serif' }}>
//                                       {project.title}
//                                     </h3>
//                                     <p className="text-gray-300/60 text-sm mt-1">{project.longDescription}</p>
//                                     <p className="text-teal-400/80 text-lg font-mono mt-2">{project.website}</p>
//                                   </div>
//                                 </div>
//                               )}
//                               <div className="absolute inset-0 bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                             </div>
//                           </div>
//                         </div>
                        
//                         {/* Content */}
//                         <div className="col-span-5 text-right">
//                           <p className="text-teal-400 text-sm font-mono mb-6">{project.category}</p>
//                           <div className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-6 mb-6">
//                             <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Calibri, sans-serif' }}>
//                               {project.description}
//                             </p>
//                           </div>
//                           <div className="flex flex-wrap gap-3 mb-8 justify-end">
//                             {project.technologies.map((tech, techIndex) => (
//                               <span key={techIndex} className="text-sm font-mono text-gray-300 hover:text-teal-400 transition-colors duration-300">
//                                 {tech}
//                               </span>
//                             ))}
//                           </div>
//                           <div className="flex items-center space-x-6 justify-end">
//                             <a href={project.githubUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="GitHub Repository">
//                               <Github size={24} />
//                             </a>
//                             <a href={project.liveUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="Live Demo">
//                               <ExternalLink size={24} />
//                             </a>
//                           </div>
//                         </div>
//                       </div>
//                     ) : (
//                       // Odd projects: Content left, Image right  
//                       <div className="grid grid-cols-12 gap-8 items-center">
//                         {/* Content */}
//                         <div className="col-span-5 text-left">
//                           <p className="text-teal-400 text-sm font-mono mb-6">{project.category}</p>
//                           <div className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-6 mb-6">
//                             <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Calibri, sans-serif' }}>
//                               {project.description}
//                             </p>
//                           </div>
//                           <div className="flex flex-wrap gap-3 mb-8 justify-start">
//                             {project.technologies.map((tech, techIndex) => (
//                               <span key={techIndex} className="text-sm font-mono text-gray-300 hover:text-teal-400 transition-colors duration-300">
//                                 {tech}
//                               </span>
//                             ))}
//                           </div>
//                           <div className="flex items-center space-x-6 justify-start">
//                             <a href={project.githubUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="GitHub Repository">
//                               <Github size={24} />
//                             </a>
//                             <a href={project.liveUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="Live Demo">
//                               <ExternalLink size={24} />
//                             </a>
//                           </div>
//                         </div>
                        
//                         {/* Image */}
//                         <div className="col-span-7">
//                           <div className="relative group">
//                             <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300">
//                               {project.imageUrl ? (
//                                 <img 
//                                   src={project.imageUrl} 
//                                   alt={project.title}
//                                   className="w-full h-96 object-cover"
//                                 />
//                               ) : (
//                                 <div className="w-full h-96 bg-gradient-to-br from-gray-700/50 to-gray-800/50 flex items-center justify-center relative overflow-hidden">
//                                   <div className="absolute inset-0 opacity-20">
//                                     <svg className="w-full h-full" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
//                                       <defs>
//                                         <pattern id={`topo-${project.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
//                                           <path d="M0 20c10-5 20-5 30 0s20 5 30 0M0 40c10-5 20-5 30 0s20 5 30 0" 
//                                                 stroke="currentColor" strokeWidth="0.5" fill="none"/>
//                                         </pattern>
//                                       </defs>
//                                       <rect width="100%" height="100%" fill={`url(#topo-${project.id})`}/>
//                                     </svg>
//                                   </div>
//                                   <div className="text-6xl text-gray-500/50">
//                                     <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//                                       <polyline points="9,18 15,12 9,6"/>
//                                       <polyline points="15,18 21,12 15,6"/>
//                                       <polyline points="3,18 9,12 3,6"/>
//                                     </svg>
//                                   </div>
//                                   <div className="absolute bottom-4 left-4 right-4">
//                                     <h3 className="text-2xl md:text-3xl font-bold text-white/80" style={{ fontFamily: 'Calibre, sans-serif' }}>
//                                       {project.title}
//                                     </h3>
//                                     <p className="text-gray-300/60 text-sm mt-1">{project.longDescription}</p>
//                                     <p className="text-teal-400/80 text-lg font-mono mt-2">{project.website}</p>
//                                   </div>
//                                 </div>
//                               )}
//                               <div className="absolute inset-0 bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// import React, { useState, useEffect } from 'react';
// import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

// export default function Projects() {
//   const [animatedIn, setAnimatedIn] = useState(false);
//   const [hoveredProject, setHoveredProject] = useState(null);

//   useEffect(() => {
//     const timer = setTimeout(() => setAnimatedIn(true), 300);
//     return () => clearTimeout(timer);
//   }, []);

//   const projects = [
//   {
//     id: 1,
//     title: "StreamSync",
//     description:
//       "A full-stack video streaming platform like YouTube, supporting authentication, video upload, likes/dislikes, comments, subscriptions, and watch history. Built with MERN stack and Tailwind CSS.",
//     longDescription:
//       "Complete media platform supporting stream, analytics, and creator profiles.",
//     website: "streamsync.live",
//     technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Socket.io", "WebRTC"],
//     githubUrl: "https://github.com/ayushjain2004/StreamSync",
//     liveUrl: "https://streamsync.live",
//     imageUrl: '/Streamsync.png',
//   },
//   {
//     id: 2,
//     title: "Typing Test App",
//     description:
//       "A real-time typing test application that tracks words per minute, accuracy, and keystrokes, with a sleek, responsive interface and performance graphs.",
//     longDescription:
//       "Test your typing speed and accuracy with real-time analytics.",
//     website: "typetest.ayush.live",
//     technologies: ["React", "JavaScript", "Tailwind CSS", "Chart.js"],
//     githubUrl: "https://github.com/ayushjain2004/typing-speed-test",
//     liveUrl: "https://typetest.ayush.live",
//     imageUrl: '/Typingtest.png',
//   },
//   {
//     id: 3,
//     title: "TaskFlow",
//     description:
//       "A team task management app with role-based access, real-time collaboration, and video call features using WebRTC. Built using MERN stack and Redux.",
//     longDescription:
//       "Collaborative task and communication platform with integrated video meetings.",
//     website: "taskflow.dev",
//     technologies: ["React", "Node.js", "MongoDB", "Redux", "WebRTC", "Express"],
//     githubUrl: "https://github.com/ayushjain2004/TaskFlow",
//     liveUrl: "https://taskflow.dev",
//     imageUrl: '/TaskFlow.png',
//   },
// ];


//   return (
//     <div className="min-h-screen text-white relative" style={{ backgroundColor: '#0A192F' }}>
//       {/* Background Pattern */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
//         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-400 rounded-full blur-3xl"></div>
//         <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
//       </div>

//       <div className="relative z-10 px-6 lg:px-12 py-20">
//         <div className="max-w-7xl mx-auto">
//           {/* Section Header */}
//           <div className={`mb-20 transition-all duration-1000 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
//             <div className="flex items-center mb-4">
//               <span className="text-teal-400 font-mono text-xl md:text-2xl mr-4">03.</span>
//               <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white" style={{ fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, BlinkMacSystemFont, Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif' }}>
//                 Projects
//               </h2>
//               <div className="flex-1 h-px bg-gray-700 ml-6 max-w-xs"></div>
//             </div>
//             <p className="text-gray-400 text-lg mb-16 ml-12" style={{ fontFamily: 'Calibri, sans-serif' }}>
//               Some things I've built
//             </p>
//           </div>

//           {/* Projects List */}
//           <div className="space-y-32">
//             {projects.map((project, index) => (
//               <div
//                 key={project.id}
//                 className={`relative transition-all duration-1000 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
//                 style={{ animationDelay: `${index * 200}ms` }}
//                 onMouseEnter={() => setHoveredProject(project.id)}
//                 onMouseLeave={() => setHoveredProject(null)}
//               >
//                 {/* Project Container */}
//                 <div className="relative">
//                   {/* Responsive Layout: Simple for mobile, alternating for desktop */}
//                   <div className="block lg:hidden">
//                     {/* Mobile Layout - Simple stacked design */}
//                     <div className="space-y-6">
//                       {/* Image */}
//                       <div className="relative group">
//                         <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300">
//                           {project.imageUrl ? (
//                             <div className="relative">
//                               <img 
//                                 src={project.imageUrl} 
//                                 alt={project.title}
//                                 className="w-full h-48 sm:h-56 object-cover"
//                               />
//                               <div className="absolute bottom-3 left-3 right-3">
//                                 <h3 className="text-lg sm:text-xl font-bold text-white/90 drop-shadow-lg" style={{ fontFamily: 'Calibre, sans-serif' }}>
//                                   {project.title}
//                                 </h3>
//                                 <p className="text-gray-200/80 text-xs mt-1 drop-shadow-md">{project.longDescription}</p>
//                                 <p className="text-teal-400/90 text-sm font-mono mt-1 drop-shadow-md">{project.website}</p>
//                               </div>
//                               <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
//                             </div>
//                           ) : (
//                             <div className="w-full h-48 sm:h-56 bg-gradient-to-br from-gray-700/50 to-gray-800/50 flex items-center justify-center relative overflow-hidden">
//                               <div className="absolute inset-0 opacity-20">
//                                 <svg className="w-full h-full" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
//                                   <defs>
//                                     <pattern id={`topo-mobile-${project.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
//                                       <path d="M0 20c10-5 20-5 30 0s20 5 30 0M0 40c10-5 20-5 30 0s20 5 30 0" 
//                                             stroke="currentColor" strokeWidth="0.5" fill="none"/>
//                                     </pattern>
//                                   </defs>
//                                   <rect width="100%" height="100%" fill={`url(#topo-mobile-${project.id})`}/>
//                                 </svg>
//                               </div>
//                               <div className="text-4xl text-gray-500/50">
//                                 <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//                                   <polyline points="9,18 15,12 9,6"/>
//                                   <polyline points="15,18 21,12 15,6"/>
//                                   <polyline points="3,18 9,12 3,6"/>
//                                 </svg>
//                               </div>
//                               <div className="absolute bottom-3 left-3 right-3">
//                                 <h3 className="text-lg sm:text-xl font-bold text-white/80" style={{ fontFamily: 'Calibre, sans-serif' }}>
//                                   {project.title}
//                                 </h3>
//                                 <p className="text-gray-300/60 text-xs mt-1">{project.longDescription}</p>
//                                 <p className="text-teal-400/80 text-sm font-mono mt-1">{project.website}</p>
//                               </div>
//                             </div>
//                           )}
//                           <div className="absolute inset-0 bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                         </div>
//                       </div>
                      
//                       {/* Content */}
//                       <div className="text-left">
//                         <p className="text-teal-400 text-sm font-mono mb-4">{project.category}</p>
//                         <div className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-4 sm:p-5 mb-5">
//                           <p className="text-gray-300 leading-relaxed text-sm sm:text-base" style={{ fontFamily: 'Calibri, sans-serif' }}>
//                             {project.description}
//                           </p>
//                         </div>
//                         <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 justify-start">
//                           {project.technologies.map((tech, techIndex) => (
//                             <span key={techIndex} className="text-xs sm:text-sm font-mono text-gray-300 hover:text-teal-400 transition-colors duration-300">
//                               {tech}
//                             </span>
//                           ))}
//                         </div>
//                         <div className="flex items-center space-x-5 justify-start">
//                           <a href={project.githubUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="GitHub Repository">
//                             <Github size={20} />
//                           </a>
//                           <a href={project.liveUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="Live Demo">
//                             <ExternalLink size={20} />
//                           </a>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Desktop Layout - Alternating design */}
//                   <div className="hidden lg:block">
//                     {index % 2 === 0 ? (
//                       // Even projects: Image left, Content right
//                       <div className="grid grid-cols-12 gap-8 items-center">
//                         {/* Image */}
//                         <div className="col-span-7">
//                           <div className="relative group">
//                             <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300">
//                               {project.imageUrl ? (
//                                 <div className="relative">
//                                   <img 
//                                     src={project.imageUrl} 
//                                     alt={project.title}
//                                     className="w-full h-96 object-cover"
//                                   />
//                                   <div className="absolute bottom-4 left-4 right-4">
//                                     <h3 className="text-2xl md:text-3xl font-bold text-white/90 drop-shadow-lg" style={{ fontFamily: 'Calibre, sans-serif' }}>
//                                       {project.title}
//                                     </h3>
//                                     <p className="text-gray-200/80 text-sm mt-1 drop-shadow-md">{project.longDescription}</p>
//                                     <p className="text-teal-400/90 text-lg font-mono mt-2 drop-shadow-md">{project.website}</p>
//                                   </div>
//                                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
//                                 </div>
//                               ) : (
//                                 <div className="w-full h-96 bg-gradient-to-br from-gray-700/50 to-gray-800/50 flex items-center justify-center relative overflow-hidden">
//                                   <div className="absolute inset-0 opacity-20">
//                                     <svg className="w-full h-full" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
//                                       <defs>
//                                         <pattern id={`topo-${project.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
//                                           <path d="M0 20c10-5 20-5 30 0s20 5 30 0M0 40c10-5 20-5 30 0s20 5 30 0" 
//                                                 stroke="currentColor" strokeWidth="0.5" fill="none"/>
//                                         </pattern>
//                                       </defs>
//                                       <rect width="100%" height="100%" fill={`url(#topo-${project.id})`}/>
//                                     </svg>
//                                   </div>
//                                   <div className="text-6xl text-gray-500/50">
//                                     <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//                                       <polyline points="9,18 15,12 9,6"/>
//                                       <polyline points="15,18 21,12 15,6"/>
//                                       <polyline points="3,18 9,12 3,6"/>
//                                     </svg>
//                                   </div>
//                                   <div className="absolute bottom-4 left-4 right-4">
//                                     <h3 className="text-2xl md:text-3xl font-bold text-white/80" style={{ fontFamily: 'Calibre, sans-serif' }}>
//                                       {project.title}
//                                     </h3>
//                                     <p className="text-gray-300/60 text-sm mt-1">{project.longDescription}</p>
//                                     <p className="text-teal-400/80 text-lg font-mono mt-2">{project.website}</p>
//                                   </div>
//                                 </div>
//                               )}
//                               <div className="absolute inset-0 bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                             </div>
//                           </div>
//                         </div>
                        
//                         {/* Content */}
//                         <div className="col-span-5 text-right">
//                           <p className="text-teal-400 text-sm font-mono mb-6">{project.category}</p>
//                           <div className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-6 mb-6">
//                             <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Calibri, sans-serif' }}>
//                               {project.description}
//                             </p>
//                           </div>
//                           <div className="flex flex-wrap gap-3 mb-8 justify-end">
//                             {project.technologies.map((tech, techIndex) => (
//                               <span key={techIndex} className="text-sm font-mono text-gray-300 hover:text-teal-400 transition-colors duration-300">
//                                 {tech}
//                               </span>
//                             ))}
//                           </div>
//                           <div className="flex items-center space-x-6 justify-end">
//                             <a href={project.githubUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="GitHub Repository">
//                               <Github size={24} />
//                             </a>
//                             <a href={project.liveUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="Live Demo">
//                               <ExternalLink size={24} />
//                             </a>
//                           </div>
//                         </div>
//                       </div>
//                     ) : (
//                       // Odd projects: Content left, Image right  
//                       <div className="grid grid-cols-12 gap-8 items-center">
//                         {/* Content */}
//                         <div className="col-span-5 text-left">
//                           <p className="text-teal-400 text-sm font-mono mb-6">{project.category}</p>
//                           <div className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-6 mb-6">
//                             <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Calibri, sans-serif' }}>
//                               {project.description}
//                             </p>
//                           </div>
//                           <div className="flex flex-wrap gap-3 mb-8 justify-start">
//                             {project.technologies.map((tech, techIndex) => (
//                               <span key={techIndex} className="text-sm font-mono text-gray-300 hover:text-teal-400 transition-colors duration-300">
//                                 {tech}
//                               </span>
//                             ))}
//                           </div>
//                           <div className="flex items-center space-x-6 justify-start">
//                             <a href={project.githubUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="GitHub Repository">
//                               <Github size={24} />
//                             </a>
//                             <a href={project.liveUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="Live Demo">
//                               <ExternalLink size={24} />
//                             </a>
//                           </div>
//                         </div>
                        
//                         {/* Image */}
//                         <div className="col-span-7">
//                           <div className="relative group">
//                             <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300">
//                               {project.imageUrl ? (
//                                 <img 
//                                   src={project.imageUrl} 
//                                   alt={project.title}
//                                   className="w-full h-96 object-cover"
//                                 />
//                               ) : (
//                                 <div className="w-full h-96 bg-gradient-to-br from-gray-700/50 to-gray-800/50 flex items-center justify-center relative overflow-hidden">
//                                   <div className="absolute inset-0 opacity-20">
//                                     <svg className="w-full h-full" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
//                                       <defs>
//                                         <pattern id={`topo-${project.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
//                                           <path d="M0 20c10-5 20-5 30 0s20 5 30 0M0 40c10-5 20-5 30 0s20 5 30 0" 
//                                                 stroke="currentColor" strokeWidth="0.5" fill="none"/>
//                                         </pattern>
//                                       </defs>
//                                       <rect width="100%" height="100%" fill={`url(#topo-${project.id})`}/>
//                                     </svg>
//                                   </div>
//                                   <div className="text-6xl text-gray-500/50">
//                                     <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//                                       <polyline points="9,18 15,12 9,6"/>
//                                       <polyline points="15,18 21,12 15,6"/>
//                                       <polyline points="3,18 9,12 3,6"/>
//                                     </svg>
//                                   </div>
//                                   <div className="absolute bottom-4 left-4 right-4">
//                                     <h3 className="text-2xl md:text-3xl font-bold text-white/80" style={{ fontFamily: 'Calibre, sans-serif' }}>
//                                       {project.title}
//                                     </h3>
//                                     <p className="text-gray-300/60 text-sm mt-1">{project.longDescription}</p>
//                                     <p className="text-teal-400/80 text-lg font-mono mt-2">{project.website}</p>
//                                   </div>
//                                 </div>
//                               )}
//                               <div className="absolute inset-0 bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// import React, { useState, useEffect } from 'react';
// import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

// export default function Projects() {
//   const [animatedIn, setAnimatedIn] = useState(false);
//   const [hoveredProject, setHoveredProject] = useState(null);

//   useEffect(() => {
//     const timer = setTimeout(() => setAnimatedIn(true), 300);
//     return () => clearTimeout(timer);
//   }, []);

//   const projects = [
//   {
//     id: 1,
//     title: "StreamSync",
//     description:
//       "A full-stack video streaming platform like YouTube, supporting authentication, video upload, likes/dislikes, comments, subscriptions, and watch history. Built with MERN stack and Tailwind CSS.",
//     longDescription:
//       "Complete media platform supporting stream, analytics, and creator profiles.",
//     technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Socket.io", "WebRTC"],
//     // githubUrl: "https://github.com/ayushjain2004/StreamSync",
//     liveUrl: "https://stream-sync-frontend.vercel.app/s",
//     imageUrl: '/Streamsync.png',
//   },
//   {
//     id: 2,
//     title: "Typing Test App",
//     description:
//       "A real-time typing test application that tracks words per minute, accuracy, and keystrokes, with a sleek, responsive interface and performance graphs.",
//     longDescription:
//       "Test your typing speed and accuracy with real-time analytics.",
//     technologies: ["React", "JavaScript", "Tailwind CSS", "Socket"],
//     // githubUrl: "https://github.com/ayushjain2004/typing-speed-test",
//     liveUrl: "https://typetest.ayush.live",
//     imageUrl: '/Typingtest.png',
//   },
//   {
//     id: 3,
//     title: "TaskFlow",
//     description:
//       "A team task management app with role-based access, real-time collaboration, and video call features using WebRTC. Built using MERN stack and Redux.",
//     longDescription:
//       "Collaborative task and communication platform with integrated video meetings.",
//     website: "taskflow.dev",
//     technologies: ["React", "Node.js", "MongoDB", "Redux", "WebRTC", "Express"],
//     // githubUrl: "https://github.com/ayushjain2004/TaskFlow",
//     liveUrl: "https://typing-frontend-kappa.vercel.app/",
//     imageUrl: '/TaskFlow.png',
//   },
// ];


//   return (
//     <div className="min-h-screen text-white relative" style={{ backgroundColor: '#0A192F' }}>
//       {/* Background Pattern */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
//         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-400 rounded-full blur-3xl"></div>
//         <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
//       </div>

//       <div className="relative z-10 px-6 lg:px-12 py-20">
//         <div className="max-w-7xl mx-auto">
//           {/* Section Header */}
//           <div className={`mb-20 transition-all duration-1000 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
//             <div className="flex items-center mb-4">
//               <span className="text-teal-400 font-mono text-xl md:text-2xl mr-4">03.</span>
//               <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white" style={{ fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, BlinkMacSystemFont, Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif' }}>
//                 Projects
//               </h2>
//               <div className="flex-1 h-px bg-gray-700 ml-6 max-w-xs"></div>
//             </div>
//             <p className="text-gray-400 text-lg mb-16 ml-12" style={{ fontFamily: 'Calibri, sans-serif' }}>
//               Some things I've built
//             </p>
//           </div>

//           {/* Projects List */}
//           <div className="space-y-32">
//             {projects.map((project, index) => (
//               <div
//                 key={project.id}
//                 className={`relative transition-all duration-1000 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
//                 style={{ animationDelay: `${index * 200}ms` }}
//                 onMouseEnter={() => setHoveredProject(project.id)}
//                 onMouseLeave={() => setHoveredProject(null)}
//               >
//                 {/* Project Container */}
//                 <div className="relative">
//                   {/* Responsive Layout: Simple for mobile, alternating for desktop */}
//                   <div className="block lg:hidden">
//                     {/* Mobile Layout - Simple stacked design */}
//                     <div className="space-y-6">
//                       {/* Image */}
//                       <div className="relative group">
//                         <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300">
//                           {project.imageUrl ? (
//                             <div className="relative">
//                               <img 
//                                 src={project.imageUrl} 
//                                 alt={project.title}
//                                 className="w-full h-48 sm:h-56 object-cover"
//                               />
//                               <div className="absolute bottom-3 left-3 right-3">
//                                 <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent drop-shadow-2xl" style={{ fontFamily: 'Calibre, sans-serif', filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.8))' }}>
//                                   {project.title}
//                                 </h3>
//                                 <p className="text-slate-200 text-xs mt-2 drop-shadow-xl font-medium" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.7)' }}>{project.longDescription}</p>
//                               </div>
//                               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent"></div>
//                             </div>
//                           ) : (
//                             <div className="w-full h-48 sm:h-56 bg-gradient-to-br from-gray-700/50 to-gray-800/50 flex items-center justify-center relative overflow-hidden">
//                               <div className="absolute inset-0 opacity-20">
//                                 <svg className="w-full h-full" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
//                                   <defs>
//                                     <pattern id={`topo-mobile-${project.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
//                                       <path d="M0 20c10-5 20-5 30 0s20 5 30 0M0 40c10-5 20-5 30 0s20 5 30 0" 
//                                             stroke="currentColor" strokeWidth="0.5" fill="none"/>
//                                     </pattern>
//                                   </defs>
//                                   <rect width="100%" height="100%" fill={`url(#topo-mobile-${project.id})`}/>
//                                 </svg>
//                               </div>
//                               <div className="text-4xl text-gray-500/50">
//                                 <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//                                   <polyline points="9,18 15,12 9,6"/>
//                                   <polyline points="15,18 21,12 15,6"/>
//                                   <polyline points="3,18 9,12 3,6"/>
//                                 </svg>
//                               </div>
//                               <div className="absolute bottom-3 left-3 right-3">
//                                 <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent" style={{ fontFamily: 'Calibre, sans-serif', filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.8))' }}>
//                                   {project.title}
//                                 </h3>
//                                 <p className="text-slate-200 text-xs mt-2 font-medium">{project.longDescription}</p>
//                               </div>
//                             </div>
//                           )}
//                           <div className="absolute inset-0 bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                         </div>
//                       </div>
                      
//                       {/* Content */}
//                       <div className="text-left">
//                         <p className="text-teal-400 text-sm font-mono mb-4">{project.category}</p>
//                         <div className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-4 sm:p-5 mb-5">
//                           <p className="text-gray-300 leading-relaxed text-sm sm:text-base" style={{ fontFamily: 'Calibri, sans-serif' }}>
//                             {project.description}
//                           </p>
//                         </div>
//                         <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 justify-start">
//                           {project.technologies.map((tech, techIndex) => (
//                             <span key={techIndex} className="text-xs sm:text-sm font-mono text-gray-300 hover:text-teal-400 transition-colors duration-300">
//                               {tech}
//                             </span>
//                           ))}
//                         </div>
//                         <div className="flex items-center space-x-5 justify-start">
//                           {/* <a href={project.githubUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="GitHub Repository">
//                             <Github size={20} />
//                           </a> */}
//                           <a href={project.liveUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="Live Demo">
//                             <ExternalLink size={20} />
//                           </a>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Desktop Layout - Alternating design */}
//                   <div className="hidden lg:block">
//                     {index % 2 === 0 ? (
//                       // Even projects: Image left, Content right
//                       <div className="grid grid-cols-12 gap-8 items-center">
//                         {/* Image */}
//                         <div className="col-span-7">
//                           <div className="relative group">
//                             <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300">
//                               {project.imageUrl ? (
//                                 <div className="relative">
//                                   <img 
//                                     src={project.imageUrl} 
//                                     alt={project.title}
//                                     className="w-full h-96 object-cover"
//                                   />
//                                   <div className="absolute bottom-4 left-4 right-4">
//                                     <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-2xl" style={{ fontFamily: 'Calibre, sans-serif', filter: 'drop-shadow(3px 3px 6px rgba(0,0,0,0.9))' }}>
//                                       {project.title}
//                                     </h3>
//                                     <p className="text-slate-100 text-sm mt-2 drop-shadow-xl font-medium" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>{project.longDescription}</p>
//                                   </div>
//                                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/25 to-transparent"></div>
//                                 </div>
//                               ) : (
//                                 <div className="w-full h-96 bg-gradient-to-br from-gray-700/50 to-gray-800/50 flex items-center justify-center relative overflow-hidden">
//                                   <div className="absolute inset-0 opacity-20">
//                                     <svg className="w-full h-full" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
//                                       <defs>
//                                         <pattern id={`topo-${project.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
//                                           <path d="M0 20c10-5 20-5 30 0s20 5 30 0M0 40c10-5 20-5 30 0s20 5 30 0" 
//                                                 stroke="currentColor" strokeWidth="0.5" fill="none"/>
//                                         </pattern>
//                                       </defs>
//                                       <rect width="100%" height="100%" fill={`url(#topo-${project.id})`}/>
//                                     </svg>
//                                   </div>
//                                   <div className="text-6xl text-gray-500/50">
//                                     <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//                                       <polyline points="9,18 15,12 9,6"/>
//                                       <polyline points="15,18 21,12 15,6"/>
//                                       <polyline points="3,18 9,12 3,6"/>
//                                     </svg>
//                                   </div>
//                                   <div className="absolute bottom-4 left-4 right-4">
//                                     <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-orange-400 via-rose-400 to-purple-500 bg-clip-text text-transparent" style={{ fontFamily: 'Calibre, sans-serif', filter: 'drop-shadow(3px 3px 6px rgba(0,0,0,0.9))' }}>
//                                       {project.title}
//                                     </h3>
//                                     <p className="text-slate-100 text-sm mt-2 font-medium" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>{project.longDescription}</p>
//                                   </div>
//                                 </div>
//                               )}
//                               <div className="absolute inset-0 bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                             </div>
//                           </div>
//                         </div>
                        
//                         {/* Content */}
//                         <div className="col-span-5 text-right">
//                           <p className="text-teal-400 text-sm font-mono mb-6">{project.category}</p>
//                           <div className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-6 mb-6">
//                             <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Calibri, sans-serif' }}>
//                               {project.description}
//                             </p>
//                           </div>
//                           <div className="flex flex-wrap gap-3 mb-8 justify-end">
//                             {project.technologies.map((tech, techIndex) => (
//                               <span key={techIndex} className="text-sm font-mono text-gray-300 hover:text-teal-400 transition-colors duration-300">
//                                 {tech}
//                               </span>
//                             ))}
//                           </div>
//                           <div className="flex items-center space-x-6 justify-end">
//                             {/* <a href={project.githubUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="GitHub Repository">
//                               <Github size={24} />
//                             </a> */}
//                             <a href={project.liveUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="Live Demo">
//                               <ExternalLink size={24} />
//                             </a>
//                           </div>
//                         </div>
//                       </div>
//                     ) : (
//                       // Odd projects: Content left, Image right  
//                       <div className="grid grid-cols-12 gap-8 items-center">
//                         {/* Content */}
//                         <div className="col-span-5 text-left">
//                           <p className="text-teal-400 text-sm font-mono mb-6">{project.category}</p>
//                           <div className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-6 mb-6">
//                             <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Calibri, sans-serif' }}>
//                               {project.description}
//                             </p>
//                           </div>
//                           <div className="flex flex-wrap gap-3 mb-8 justify-start">
//                             {project.technologies.map((tech, techIndex) => (
//                               <span key={techIndex} className="text-sm font-mono text-gray-300 hover:text-teal-400 transition-colors duration-300">
//                                 {tech}
//                               </span>
//                             ))}
//                           </div>
//                           <div className="flex items-center space-x-6 justify-start">
//                             {/* <a href={project.githubUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="GitHub Repository">
//                               <Github size={24} />
//                             </a> */}
//                             <a href={project.liveUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="Live Demo">
//                               <ExternalLink size={24} />
//                             </a>
//                           </div>
//                         </div>
                        
//                         {/* Image */}
//                         <div className="col-span-7">
//                           <div className="relative group">
//                             <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300">
//                               {project.imageUrl ? (
//                                 <div className="relative">
//                                   <img 
//                                     src={project.imageUrl} 
//                                     alt={project.title}
//                                     className="w-full h-96 object-cover"
//                                   />
//                                   <div className="absolute bottom-4 left-4 right-4">
//                                     <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-amber-400 via-emerald-400 to-cyan-500 bg-clip-text text-transparent drop-shadow-2xl" style={{ fontFamily: 'Calibre, sans-serif', filter: 'drop-shadow(3px 3px 6px rgba(0,0,0,0.9))' }}>
//                                       {project.title}
//                                     </h3>
//                                     <p className="text-slate-100 text-sm mt-2 drop-shadow-xl font-medium" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>{project.longDescription}</p>
//                                   </div>
//                                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/25 to-transparent"></div>
//                                 </div>
//                               ) : (
//                                 <div className="w-full h-96 bg-gradient-to-br from-gray-700/50 to-gray-800/50 flex items-center justify-center relative overflow-hidden">
//                                   <div className="absolute inset-0 opacity-20">
//                                     <svg className="w-full h-full" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
//                                       <defs>
//                                         <pattern id={`topo-${project.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
//                                           <path d="M0 20c10-5 20-5 30 0s20 5 30 0M0 40c10-5 20-5 30 0s20 5 30 0" 
//                                                 stroke="currentColor" strokeWidth="0.5" fill="none"/>
//                                         </pattern>
//                                       </defs>
//                                       <rect width="100%" height="100%" fill={`url(#topo-${project.id})`}/>
//                                     </svg>
//                                   </div>
//                                   <div className="text-6xl text-gray-500/50">
//                                     <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//                                       <polyline points="9,18 15,12 9,6"/>
//                                       <polyline points="15,18 21,12 15,6"/>
//                                       <polyline points="3,18 9,12 3,6"/>
//                                     </svg>
//                                   </div>
//                                   <div className="absolute bottom-4 left-4 right-4">
//                                     <h3 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: 'Calibre, sans-serif' }}>
//                                       {project.title}
//                                     </h3>
//                                     <p className="text-gray-200 text-sm mt-1">{project.longDescription}</p>

//                                   </div>
//                                 </div>
//                               )}
//                               <div className="absolute inset-0 bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

export default function Projects() {
  const [animatedIn, setAnimatedIn] = useState(false);
  const [hoveredProject, setHoveredProject] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedIn(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const projects = [
  {
    id: 1,
    title: "StreamSync",
    description:
      "A full-stack video streaming platform like YouTube, supporting authentication, video upload, likes/dislikes, comments, subscriptions, and watch history. Built with MERN stack and Tailwind CSS.",
    longDescription:
      "Complete media platform supporting stream, analytics, and creator profiles.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Socket.io", "WebRTC"],
    // githubUrl: "https://github.com/ayushjain2004/StreamSync",
    liveUrl: "https://stream-sync-frontend.vercel.app/",
    imageUrl: '/Streamsync.png',
  },
  {
    id: 2,
    title: "Typing Test App",
    description:
      "A real-time typing test application that tracks words per minute, accuracy, and keystrokes, with a sleek, responsive interface and performance graphs.",
    longDescription:
      "Test your typing speed and accuracy with real-time analytics.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Socket"],
    // githubUrl: "https://github.com/ayushjain2004/typing-speed-test",
    liveUrl: "https://typing-frontend-kappa.vercel.app/",
    imageUrl: '/Typingtest.png',
  },
  {
    id: 3,
    title: "TaskFlow",
    description:
      "A team task management app with role-based access, real-time collaboration, and video call features using WebRTC. Built using MERN stack and Redux.",
    longDescription:
      "Collaborative task and communication platform with integrated video meetings.",
    website: "taskflow.dev",
    technologies: ["React", "Node.js", "MongoDB", "Redux", "WebRTC", "Express"],
    // githubUrl: "https://github.com/ayushjain2004/TaskFlow",
    liveUrl: "https://change-network-frontend-xi.vercel.app//",
    imageUrl: '/TaskFlow.png',
  },
];


  return (
    <div className="min-h-screen text-white relative" style={{ backgroundColor: '#0A192F' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 px-6 lg:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className={`mb-20 transition-all duration-1000 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center mb-4">
              <span className="text-teal-400 font-mono text-xl md:text-2xl mr-4">03.</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white" style={{ fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, BlinkMacSystemFont, Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif' }}>
                Projects
              </h2>
              <div className="flex-1 h-px bg-gray-700 ml-6 max-w-xs"></div>
            </div>
            <p className="text-gray-400 text-lg mb-16 ml-12" style={{ fontFamily: 'Calibri, sans-serif' }}>
               Things that  I've built
            </p>
          </div>

          {/* Projects List */}
          <div className="space-y-32">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`relative transition-all duration-1000 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ animationDelay: `${index * 200}ms` }}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                {/* Project Container */}
                <div className="relative">
                  {/* Responsive Layout: Simple for mobile, alternating for desktop */}
                  <div className="block lg:hidden">
                    {/* Mobile Layout - Simple stacked design */}
                    <div className="space-y-6">
                      {/* Image */}
                      <div className="relative group">
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="block">
                          <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300 cursor-pointer">
                            {project.imageUrl ? (
                              <div className="relative">
                                <img 
                                  src={project.imageUrl} 
                                  alt={project.title}
                                  className="w-full h-48 sm:h-56 object-cover"
                                />
                              </div>
                            ) : (
                              <div className="w-full h-48 sm:h-56 bg-gradient-to-br from-gray-700/50 to-gray-800/50 flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 opacity-20">
                                  <svg className="w-full h-full" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
                                    <defs>
                                      <pattern id={`topo-mobile-${project.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                                        <path d="M0 20c10-5 20-5 30 0s20 5 30 0M0 40c10-5 20-5 30 0s20 5 30 0" 
                                              stroke="currentColor" strokeWidth="0.5" fill="none"/>
                                      </pattern>
                                    </defs>
                                    <rect width="100%" height="100%" fill={`url(#topo-mobile-${project.id})`}/>
                                  </svg>
                                </div>
                                <div className="text-4xl text-gray-500/50">
                                  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="9,18 15,12 9,6"/>
                                    <polyline points="15,18 21,12 15,6"/>
                                    <polyline points="3,18 9,12 3,6"/>
                                  </svg>
                                </div>
                              </div>
                            )}
                            <div className="absolute inset-0 bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          </div>
                        </a>
                      </div>
                      
                      {/* Content */}
                      <div className="text-left">
                        <h3 className="text-teal-400 text-xl sm:text-2xl font-bold mb-4" style={{ fontFamily: 'Calibre, sans-serif' }}>
                          {project.title}
                        </h3>
                        <div className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-4 sm:p-5 mb-5">
                          <p className="text-gray-300 leading-relaxed text-sm sm:text-base" style={{ fontFamily: 'Calibri, sans-serif' }}>
                            {project.description}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 justify-start">
                          {project.technologies.map((tech, techIndex) => (
                            <span key={techIndex} className="text-xs sm:text-sm font-mono text-gray-300 hover:text-teal-400 transition-colors duration-300">
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center space-x-5 justify-start">
                          {/* <a href={project.githubUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="GitHub Repository">
                            <Github size={20} />
                          </a> */}
                          <a href={project.liveUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="Live Demo">
                            <ExternalLink size={20} />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Desktop Layout - Alternating design */}
                  <div className="hidden lg:block">
                    {index % 2 === 0 ? (
                      // Even projects: Image left, Content right
                      <div className="grid grid-cols-12 gap-8 items-center">
                        {/* Image */}
                        <div className="col-span-7">
                          <div className="relative group">
                            <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300">
                              {project.imageUrl ? (
                                <div className="relative">
                                  <img 
                                    src={project.imageUrl} 
                                    alt={project.title}
                                    className="w-full h-96 object-cover"
                                  />
                                </div>
                              ) : (
                                <div className="w-full h-96 bg-gradient-to-br from-gray-700/50 to-gray-800/50 flex items-center justify-center relative overflow-hidden">
                                  <div className="absolute inset-0 opacity-20">
                                    <svg className="w-full h-full" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
                                      <defs>
                                        <pattern id={`topo-${project.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                                          <path d="M0 20c10-5 20-5 30 0s20 5 30 0M0 40c10-5 20-5 30 0s20 5 30 0" 
                                                stroke="currentColor" strokeWidth="0.5" fill="none"/>
                                        </pattern>
                                      </defs>
                                      <rect width="100%" height="100%" fill={`url(#topo-${project.id})`}/>
                                    </svg>
                                  </div>
                                  <div className="text-6xl text-gray-500/50">
                                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                                      <polyline points="9,18 15,12 9,6"/>
                                      <polyline points="15,18 21,12 15,6"/>
                                      <polyline points="3,18 9,12 3,6"/>
                                    </svg>
                                  </div>
                                </div>
                              )}
                              <div className="absolute inset-0 bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Content */}
                        <div className="col-span-5 text-right">
                          <h3 className="text-teal-400 text-2xl md:text-3xl font-bold mb-6" style={{ fontFamily: 'Calibre, sans-serif' }}>
                            {project.title}
                          </h3>
                          <div className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-6 mb-6">
                            <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Calibri, sans-serif' }}>
                              {project.description}
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-3 mb-8 justify-end">
                            {project.technologies.map((tech, techIndex) => (
                              <span key={techIndex} className="text-sm font-mono text-gray-300 hover:text-teal-400 transition-colors duration-300">
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center space-x-6 justify-end">
                            {/* <a href={project.githubUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="GitHub Repository">
                              <Github size={24} />
                            </a> */}
                            <a href={project.liveUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="Live Demo">
                              <ExternalLink size={24} />
                            </a>
                          </div>
                        </div>
                      </div>
                    ) : (
                      // Odd projects: Content left, Image right  
                      <div className="grid grid-cols-12 gap-8 items-center">
                        {/* Content */}
                        <div className="col-span-5 text-left">
                          <h3 className="text-teal-400 text-2xl md:text-3xl font-bold mb-6" style={{ fontFamily: 'Calibre, sans-serif' }}>
                            {project.title}
                          </h3>
                          <div className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-6 mb-6">
                            <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Calibri, sans-serif' }}>
                              {project.description}
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-3 mb-8 justify-start">
                            {project.technologies.map((tech, techIndex) => (
                              <span key={techIndex} className="text-sm font-mono text-gray-300 hover:text-teal-400 transition-colors duration-300">
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center space-x-6 justify-start">
                            {/* <a href={project.githubUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="GitHub Repository">
                              <Github size={24} />
                            </a> */}
                            <a href={project.liveUrl} className="text-gray-300 hover:text-teal-400 transition-all duration-300 hover:scale-110" aria-label="Live Demo">
                              <ExternalLink size={24} />
                            </a>
                          </div>
                        </div>
                        
                        {/* Image */}
                        <div className="col-span-7">
                          <div className="relative group">
                            <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300">
                              {project.imageUrl ? (
                                <div className="relative">
                                  <img 
                                    src={project.imageUrl} 
                                    alt={project.title}
                                    className="w-full h-96 object-cover"
                                  />
                                </div>
                              ) : (
                                <div className="w-full h-96 bg-gradient-to-br from-gray-700/50 to-gray-800/50 flex items-center justify-center relative overflow-hidden">
                                  <div className="absolute inset-0 opacity-20">
                                    <svg className="w-full h-full" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
                                      <defs>
                                        <pattern id={`topo-${project.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                                          <path d="M0 20c10-5 20-5 30 0s20 5 30 0M0 40c10-5 20-5 30 0s20 5 30 0" 
                                                stroke="currentColor" strokeWidth="0.5" fill="none"/>
                                        </pattern>
                                      </defs>
                                      <rect width="100%" height="100%" fill={`url(#topo-${project.id})`}/>
                                    </svg>
                                  </div>
                                  <div className="text-6xl text-gray-500/50">
                                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                                      <polyline points="9,18 15,12 9,6"/>
                                      <polyline points="15,18 21,12 15,6"/>
                                      <polyline points="3,18 9,12 3,6"/>
                                    </svg>
                                  </div>
                                </div>
                              )}
                              <div className="absolute inset-0 bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}