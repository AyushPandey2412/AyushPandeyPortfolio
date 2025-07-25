// import React from 'react';

// const ContactSection = () => {
//   return (
//     <div className="min-h-screen text-slate-300 p-4 md:p-8 flex items-center justify-center" style={{backgroundColor: '#0A192F'}}>
//       <div className="max-w-3xl mx-auto text-center">
//         {/* Section Number */}
//         <div className="mb-6">
//           <span className="text-emerald-400 font-medium text-lg">07. What's Next?</span>
//         </div>

//         {/* Main Heading */}
//         <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 md:mb-12">
//           Get In Touch
//         </h1>

//         {/* Description */}
//         <div className="space-y-6 mb-12 md:mb-16">
//           <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
//             I'm an email away for all your constructive feedback, improvement 
//             suggestions, remarkable ideas, fun collaboration, tech discussions, mutual 
//             networking or to meet over a coffee.
//           </p>

//           <p className="text-slate-400 text-lg md:text-xl leading-relaxed">
//             Curious about my setup? Head over to my <span className="text-emerald-400 font-medium">uses</span> page.
//           </p>

//           <p className="text-slate-400 text-lg md:text-xl leading-relaxed">
//             Like indie music? You'll definitely love <span className="text-emerald-400 font-medium">music</span> page.
//           </p>
//         </div>

//         {/* Call to Action Button */}
//         <div className="flex justify-center">
//           <button className="border-2 border-emerald-400 text-emerald-400 px-8 py-4 rounded-md hover:bg-emerald-400 hover:text-slate-900 transition-all duration-300 font-medium text-lg flex items-center gap-2">
//             Say Hello 
//             <span className="text-xl">👋</span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ContactSection;



import React from 'react';

const ContactSection = () => {
  return (
    <div
      className="min-h-screen text-slate-300 p-4 md:p-8 flex items-center justify-center"
      style={{ backgroundColor: '#0A192F' }}
    >
      <div className="max-w-3xl mx-auto text-center">
        {/* Section Number */}
        <div className="mb-6">
          <span className="text-emerald-400 font-medium text-lg">06. What's Next?</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 md:mb-12">
          Get In Touch
        </h1>

        {/* Description */}
        <div className="space-y-6 mb-12 md:mb-16">
          <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Whether you want to discuss a project, share feedback, collaborate on something cool, or just talk tech — my inbox is open.
          </p>

          <p className="text-slate-400 text-lg md:text-xl leading-relaxed">
            You can reach me directly at <span className="text-emerald-400 font-medium">ayushpandey5248@gmail.com</span> or call/text me at <span className="text-emerald-400 font-medium">+91 9323732546</span>.
          </p>

          <p className="text-slate-400 text-lg md:text-xl leading-relaxed">
            Let’s build something meaningful together — or grab a coffee and chat about code ☕
          </p>
        </div>

        {/* Call to Action Button */}
        <div className="flex justify-center">
          <a
            href="mailto:ayushpandey5248@gmail.com"
            className="border-2 border-emerald-400 text-emerald-400 px-8 py-4 rounded-md hover:bg-emerald-400 hover:text-slate-900 transition-all duration-300 font-medium text-lg flex items-center gap-2"
          >
            Say Hello <span className="text-xl">👋</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
