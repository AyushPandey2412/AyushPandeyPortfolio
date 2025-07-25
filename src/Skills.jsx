// import React, { useState, useEffect } from 'react';
// import { Code, Smartphone, Database, Globe, Palette, Camera, Zap, Coffee, Server, Cloud } from 'lucide-react';

// export default function Skills() {
//   const [hoveredSkill, setHoveredSkill] = useState(null);
//   const [animatedIn, setAnimatedIn] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => setAnimatedIn(true), 300);
//     return () => clearTimeout(timer);
//   }, []);

//   const skillCategories = [
//     {
//       title: "Frontend Development",
//       icon: <Globe className="w-6 h-6" />,
//       color: "#61DAFB",
//       skills: [
//         { name: "CSS", icon: "🎨" },
//         { name: "Tailwind CSS", icon: "💨" },
//         { name: "JavaScript", icon: "⚡" },
//         { name: "React.js", icon: "⚛️" },
//         { name: "Redux", icon: "🔄" }
//       ]
//     },
//     {
//       title: "Backend Development",
//       icon: <Server className="w-6 h-6" />,
//       color: "#4ECDC4",
//       skills: [
//         { name: "Node.js", icon: "🟢" },
//         { name: "Express.js", icon: "🚀" },
//         { name: "PHP", icon: "🐘" },
//         { name: "WordPress", icon: "📝" }
//       ]
//     },
//     {
//       title: "Mobile Development",
//       icon: <Smartphone className="w-6 h-6" />,
//       color: "#FF6B6B",
//       skills: [
//         { name: "React Native", icon: "📱" }
//       ]
//     },
//     {
//       title: "Realtime Communication",
//       icon: <Zap className="w-6 h-6" />,
//       color: "#FF7675",
//       skills: [
//         { name: "Socket.io", icon: "🔗" },
//         { name: "WebRTC", icon: "📹" }
//       ]
//     },
//     {
//       title: "Database",
//       icon: <Database className="w-6 h-6" />,
//       color: "#45B7D1",
//       skills: [
//         { name: "MySQL", icon: "🗄️" },
//         { name: "MongoDB", icon: "🍃" },
//         { name: "PostgreSQL", icon: "🐘" }
//       ]
//     },
//     {
//       title: "DevOps & Tools",
//       icon: <Cloud className="w-6 h-6" />,
//       color: "#96CEB4",
//       skills: [
//         { name: "Docker", icon: "🐳" },
//         { name: "Kubernetes", icon: "☸️" },
//         { name: "AWS", icon: "☁️" },
//         { name: "Git", icon: "🌿" },
//         { name: "CI/CD", icon: "🔁" }
//       ]
//     }
//   ];

//   return (
//     <div className="min-h-screen text-white relative overflow-hidden" style={{ backgroundColor: '#0A192F' }}>
//       {/* Animated Background Elements */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {/* Floating Particles */}
//         {Array.from({ length: 15 }).map((_, i) => (
//           <div
//             key={i}
//             className="absolute w-2 h-2 bg-teal-400 rounded-full opacity-20"
//             style={{
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//               animation: `float ${6 + Math.random() * 4}s ease-in-out infinite`,
//               animationDelay: `${Math.random() * 5}s`
//             }}
//           />
//         ))}
        
//         {/* Gradient Orbs */}
//         <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-teal-400 rounded-full opacity-5 blur-3xl"></div>
//         <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full opacity-5 blur-3xl"></div>
//       </div>

//       <div className="relative z-10 px-6 lg:px-12 py-20">
//         <div className="max-w-7xl mx-auto">
//           {/* Section Header */}
//           <div className={`text-center mb-20 transition-all duration-1000 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
//             <p className="text-teal-400 text-sm md:text-base font-mono mb-4">
//               &lt; 02. Skills &amp; Technologies /&gt;
//             </p>
//             <h2 
//               className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-6"
//               style={{ 
//                 fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, sans-serif',
//                 color: '#E6F1FF'
//               }}
//             >
//               My Toolkit
//             </h2>
//             <p 
//               className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed"
//               style={{ fontFamily: 'Calibri, sans-serif', fontWeight: '600' }}
//             >
//               Technologies and tools I use to bring ideas to life
//             </p>
//           </div>

//           {/* Skills Categories Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
//             {skillCategories.map((category, categoryIndex) => (
//               <div
//                 key={categoryIndex}
//                 className={`group transition-all duration-700 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
//                 style={{ animationDelay: `${categoryIndex * 200}ms` }}
//               >
//                 {/* Category Card */}
//                 <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl group-hover:bg-gray-800/40 h-full">
//                   {/* Glow Effect */}
//                   <div 
//                     className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
//                     style={{ 
//                       background: `radial-gradient(circle at center, ${category.color}20, transparent 70%)`
//                     }}
//                   />
                  
//                   {/* Content */}
//                   <div className="relative z-10">
//                     {/* Category Header */}
//                     <div className="flex items-center mb-6">
//                       <div 
//                         className="flex items-center justify-center w-12 h-12 rounded-lg mr-4 group-hover:scale-110 transition-transform duration-300"
//                         style={{ backgroundColor: `${category.color}20`, color: category.color }}
//                       >
//                         {category.icon}
//                       </div>
//                       <h3 
//                         className="text-lg md:text-xl font-semibold text-gray-200 group-hover:text-white transition-colors duration-300"
//                         style={{ fontFamily: 'Calibri, sans-serif' }}
//                       >
//                         {category.title}
//                       </h3>
//                     </div>

//                     {/* Skills Grid */}
//                     <div className={`grid gap-3 ${
//                       category.skills.length <= 2 ? 'grid-cols-1' : 
//                       category.skills.length <= 4 ? 'grid-cols-2' : 
//                       'grid-cols-2 sm:grid-cols-3'
//                     }`}>
//                       {category.skills.map((skill, skillIndex) => (
//                         <div
//                           key={skillIndex}
//                           className="flex items-center bg-gray-900/30 rounded-lg p-3 hover:bg-gray-900/50 transition-all duration-300 hover:scale-105"
//                           onMouseEnter={() => setHoveredSkill(`${categoryIndex}-${skillIndex}`)}
//                           onMouseLeave={() => setHoveredSkill(null)}
//                         >
//                           {/* Skill Icon */}
//                           <div className="text-2xl mr-3 group-hover:scale-125 transition-transform duration-300">
//                             {skill.icon}
//                           </div>
                          
//                           {/* Skill Name */}
//                           <span 
//                             className="text-gray-300 text-sm font-medium group-hover:text-white transition-colors duration-300"
//                             style={{ fontFamily: 'Calibri, sans-serif' }}
//                           >
//                             {skill.name}
//                           </span>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
                  
//                   {/* Category Color Indicator */}
//                   <div 
//                     className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl transition-all duration-300"
//                     style={{ backgroundColor: category.color, opacity: 0.7 }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Bottom Section */}
//           <div className={`text-center mt-20 transition-all duration-1000 delay-700 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
//             <div className="flex items-center justify-center mb-8">
//               <div className="flex items-center space-x-2 bg-gradient-to-r from-teal-400/20 to-blue-500/20 rounded-full px-6 py-3 border border-teal-400/30">
//                 <Coffee className="w-5 h-5 text-teal-400" />
//                 <span className="text-gray-300 font-mono text-sm">Full-stack development with modern technologies</span>
//               </div>
//             </div>
            
//             <a 
//               href="#projects" 
//               className="inline-flex items-center border border-teal-400 text-teal-400 px-8 py-4 rounded-lg font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300 group hover:scale-105"
//             >
//               See What I've Built
//               <svg 
//                 className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" 
//                 fill="none" 
//                 stroke="currentColor" 
//                 viewBox="0 0 24 24"
//               >
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//               </svg>
//             </a>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes float {
//           0%, 100% { transform: translateY(0px) rotate(0deg); }
//           50% { transform: translateY(-10px) rotate(180deg); }
//         }
//       `}</style>
//     </div>
//   );
// }



import React, { useState, useEffect } from 'react';
import { Code, Smartphone, Database, Globe, Palette, Camera, Zap, Coffee, Server, Cloud } from 'lucide-react';

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [animatedIn, setAnimatedIn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedIn(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Globe className="w-6 h-6" />,
      color: "#61DAFB",
      skills: [
        { name: "CSS", icon: "🎨" },
        { name: "Tailwind CSS", icon: "💨" },
        { name: "JavaScript", icon: "⚡" },
        { name: "React.js", icon: "⚛️" },
        { name: "Redux", icon: "🔄" }
      ]
    },
    {
      title: "Backend Development",
      icon: <Server className="w-6 h-6" />,
      color: "#4ECDC4",
      skills: [
        { name: "Node.js", icon: "🟢" },
        { name: "Express.js", icon: "🚀" },
        { name: "PHP", icon: "🐘" },
        { name: "WordPress", icon: "📝" }
      ]
    },
    {
      title: "Mobile Development",
      icon: <Smartphone className="w-6 h-6" />,
      color: "#FF6B6B",
      skills: [
        { name: "React Native", icon: "📱" }
      ]
    },
    {
      title: "Realtime Communication",
      icon: <Zap className="w-6 h-6" />,
      color: "#FF7675",
      skills: [
        { name: "Socket.io", icon: "🔗" },
        { name: "WebRTC", icon: "📹" }
      ]
    },
    {
      title: "Database",
      icon: <Database className="w-6 h-6" />,
      color: "#45B7D1",
      skills: [
        { name: "MySQL", icon: "🗄️" },
        { name: "MongoDB", icon: "🍃" },
        { name: "PostgreSQL", icon: "🐘" }
      ]
    },
    {
      title: "DevOps & Tools",
      icon: <Cloud className="w-6 h-6" />,
      color: "#96CEB4",
      skills: [
        { name: "Docker", icon: "🐳" },
        { name: "Kubernetes", icon: "☸️" },
        { name: "AWS", icon: "☁️" },
        { name: "Git", icon: "🌿" },
        { name: "CI/CD", icon: "🔁" }
      ]
    }
  ];

  return (
    <div className="min-h-screen text-white relative overflow-hidden" style={{ backgroundColor: '#0A192F' }}>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-teal-400 rounded-full opacity-5 blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full opacity-5 blur-3xl"></div>
      </div>

      <div className="relative z-10 px-6 lg:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className={`mb-20 transition-all duration-1000 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center mb-4">
              <span className="text-teal-400 font-mono text-xl md:text-2xl mr-4">02.</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white" style={{ fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, BlinkMacSystemFont, Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif' }}>
                Skills
              </h2>
              <div className="flex-1 h-px bg-gray-700 ml-6 max-w-xs"></div>
            </div>
            <p className="text-gray-400 text-lg mb-16 ml-12" style={{ fontFamily: 'Calibri, sans-serif' }}>
              My toolkit and technologies
            </p>
          </div>

          {/* Skills Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={categoryIndex}
                className={`group transition-all duration-700 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ animationDelay: `${categoryIndex * 200}ms` }}
              >
                {/* Category Card */}
                <div className="relative bg-gray-800/20 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/30 hover:border-teal-400/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl h-full">
                  {/* Content */}
                  <div className="relative z-10">
                    {/* Category Header */}
                    <div className="flex items-center mb-6">
                      <div 
                        className="flex items-center justify-center w-12 h-12 rounded-lg mr-4 group-hover:scale-110 transition-transform duration-300"
                        style={{ backgroundColor: `${category.color}20`, color: category.color }}
                      >
                        {category.icon}
                      </div>
                      <h3 
                        className="text-lg md:text-xl font-semibold text-gray-200 group-hover:text-white transition-colors duration-300"
                        style={{ fontFamily: 'Calibri, sans-serif' }}
                      >
                        {category.title}
                      </h3>
                    </div>

                    {/* Skills Grid */}
                    <div className={`grid gap-3 ${
                      category.skills.length <= 2 ? 'grid-cols-1' : 
                      category.skills.length <= 4 ? 'grid-cols-2' : 
                      'grid-cols-2 sm:grid-cols-3'
                    }`}>
                      {category.skills.map((skill, skillIndex) => (
                        <div
                          key={skillIndex}
                          className="flex items-center bg-gray-900/30 rounded-lg p-3 hover:bg-gray-900/50 transition-all duration-300 hover:scale-105"
                          onMouseEnter={() => setHoveredSkill(`${categoryIndex}-${skillIndex}`)}
                          onMouseLeave={() => setHoveredSkill(null)}
                        >
                          {/* Skill Icon */}
                          <div className="text-2xl mr-3 group-hover:scale-125 transition-transform duration-300">
                            {skill.icon}
                          </div>
                          
                          {/* Skill Name */}
                          <span 
                            className="text-gray-300 text-sm font-medium group-hover:text-white transition-colors duration-300"
                            style={{ fontFamily: 'Calibri, sans-serif' }}
                          >
                            {skill.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Category Color Indicator */}
                  <div 
                    className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl transition-all duration-300"
                    style={{ backgroundColor: category.color, opacity: 0.7 }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Section */}
          <div className={`text-center mt-20 transition-all duration-1000 delay-700 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center space-x-2 bg-gradient-to-r from-teal-400/20 to-blue-500/20 rounded-full px-6 py-3 border border-teal-400/30">
                <Coffee className="w-5 h-5 text-teal-400" />
                <span className="text-gray-300 font-mono text-sm">
  Passionately turning ideas into interactive realities
</span>

              </div>
            </div>
            
            <a 
              href="#projects" 
              className="inline-flex items-center border border-teal-400 text-teal-400 px-8 py-4 rounded-lg font-mono text-sm hover:bg-teal-400 hover:text-slate-900 transition-all duration-300 group hover:scale-105"
            >
              See What I've Built
              <svg 
                className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(180deg); }
        }
      `}</style>
    </div>
  );
}