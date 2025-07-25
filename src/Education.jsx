// import React, { useState } from 'react';

// const Education = () => {
//   const [selectedEducation, setSelectedEducation] = useState(0);

//   const educationData = [
//     {
//       institution: "Swami Keshvanand Institute of Technology",
//       degree: "Bachelor of Technology",
//       branch: "Information Technology",
//       year: "2019",
//       location: "Jaipur, IND",
//       aggregate: "72.92%",
//       university: "Rajasthan Technical University, Kota",
//       medium: "English"
//     },
//     {
//       institution: "Central Public School",
//       degree: "Senior Secondary (XII)",
//       branch: "Science Stream",
//       year: "2017",
//       location: "Jaipur, IND",
//       aggregate: "78.5%",
//       university: "CBSE Board",
//       medium: "English"
//     },
//     {
//       institution: "Global Public School",
//       degree: "Secondary (X)",
//       branch: "All Subjects",
//       year: "2015",
//       location: "Jaipur, IND",
//       aggregate: "85.2%",
//       university: "CBSE Board",
//       medium: "English"
//     }
//   ];

//   return (
//     <div className="min-h-screen text-slate-300 p-4 md:p-8" style={{backgroundColor: '#0A192F'}}>
//       <div className="max-w-5xl mx-auto">
//         {/* Section Header */}
//         <div className="flex items-center mb-8 md:mb-10">
//           <span className="text-emerald-400 font-medium text-lg mr-4">06.</span>
//           <h2 className="text-2xl md:text-3xl font-bold text-white">Education</h2>
//           <div className="flex-1 ml-4 md:ml-6 border-b border-slate-700"></div>
//         </div>

//         {/* Education Layout */}
//         <div className="flex flex-col md:flex-row">
//           {/* Left Sidebar - Education List */}
//           <div className="mb-6 md:mb-0 md:w-80 md:mr-12">
//             <div className="space-y-8">
//               <div 
//                 className={`font-medium text-base cursor-pointer transition-colors duration-200 ${
//                   selectedEducation === 0 
//                     ? 'text-emerald-400 border-l-2 border-emerald-400 pl-4' 
//                     : 'text-slate-500 hover:text-emerald-400 pl-4'
//                 }`}
//                 onClick={() => setSelectedEducation(0)}
//               >
//                 Swami Keshvanand Institute of Technology
//               </div>
              
//               <div 
//                 className={`font-medium text-base cursor-pointer transition-colors duration-200 ${
//                   selectedEducation === 1 
//                     ? 'text-emerald-400 border-l-2 border-emerald-400 pl-4' 
//                     : 'text-slate-500 hover:text-emerald-400 pl-4'
//                 }`}
//                 onClick={() => setSelectedEducation(1)}
//               >
//                 Central Public School
//               </div>
              
//               <div 
//                 className={`font-medium text-base cursor-pointer transition-colors duration-200 ${
//                   selectedEducation === 2 
//                     ? 'text-emerald-400 border-l-2 border-emerald-400 pl-4' 
//                     : 'text-slate-500 hover:text-emerald-400 pl-4'
//                 }`}
//                 onClick={() => setSelectedEducation(2)}
//               >
//                 Global Public School
//               </div>
//             </div>
//           </div>

//           {/* Right Content */}
//           <div className="flex-1">
//             <div className="mb-8">
//               <h3 className="text-xl md:text-2xl font-medium text-slate-200 mb-3">
//                 {educationData[selectedEducation].degree} @ <span className="text-emerald-400">{educationData[selectedEducation].institution}</span>
//               </h3>
              
//               <div className="text-slate-400 mb-2 font-mono text-sm">
//                 {educationData[selectedEducation].year}
//               </div>
              
//               <div className="text-slate-400 mb-6 md:mb-8 font-mono text-sm">
//                 {educationData[selectedEducation].location}
//               </div>

//               {/* Education Details */}
//               <div className="space-y-4 md:space-y-6">
//                 <div className="flex">
//                   <span className="text-emerald-400 mr-3 md:mr-4 mt-1 flex-shrink-0">▸</span>
//                   <p className="text-slate-300 leading-relaxed text-sm md:text-base">
//                     Branch - {educationData[selectedEducation].branch}
//                   </p>
//                 </div>

//                 <div className="flex">
//                   <span className="text-emerald-400 mr-3 md:mr-4 mt-1 flex-shrink-0">▸</span>
//                   <p className="text-slate-300 leading-relaxed text-sm md:text-base">
//                     Aggregate - {educationData[selectedEducation].aggregate}
//                   </p>
//                 </div>

//                 <div className="flex">
//                   <span className="text-emerald-400 mr-3 md:mr-4 mt-1 flex-shrink-0">▸</span>
//                   <p className="text-slate-300 leading-relaxed text-sm md:text-base">
//                     University - {educationData[selectedEducation].university}
//                   </p>
//                 </div>

//                 <div className="flex">
//                   <span className="text-emerald-400 mr-3 md:mr-4 mt-1 flex-shrink-0">▸</span>
//                   <p className="text-slate-300 leading-relaxed text-sm md:text-base">
//                     Medium - {educationData[selectedEducation].medium}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Education;


import React, { useState } from 'react';

const Education = () => {
  const [selectedEducation, setSelectedEducation] = useState(0);

  const educationData = [
    {
      institution: "NES Ratnam College",
      degree: "B.Sc. Information Technology",
      branch: "Information Technology",
      year: "Aug 2022 – Apr 2025",
      location: "Bhandup, Mumbai",
      aggregate: "GPA 9.62",
      university: "Mumbai University",
      medium: "English"
    },
    {
      institution: "I.D.U.B.S. Junior College",
      degree: "HSC (12th Standard)",
      branch: "Science (IT)",
      year: "2022",
      location: "Bhandup, Mumbai",
      aggregate: "61.83%",
      university: "Maharashtra State Board",
      medium: "English"
    }
  ];

  return (
    <div className="min-h-screen text-slate-300 p-4 md:p-8" style={{ backgroundColor: '#0A192F' }}>
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="flex items-center mb-8 md:mb-10">
          <span className="text-emerald-400 font-medium text-lg mr-4">05.</span>
          <h2 className="text-2xl md:text-3xl font-bold text-white">Education</h2>
          <div className="flex-1 ml-4 md:ml-6 border-b border-slate-700"></div>
        </div>

        {/* Education Layout */}
        <div className="flex flex-col md:flex-row">
          {/* Left Sidebar - Education List */}
          <div className="mb-6 md:mb-0 md:w-80 md:mr-12">
            <div className="space-y-8">
              {educationData.map((edu, index) => (
                <div
                  key={index}
                  className={`font-medium text-base cursor-pointer transition-colors duration-200 ${
                    selectedEducation === index
                      ? 'text-emerald-400 border-l-2 border-emerald-400 pl-4'
                      : 'text-slate-500 hover:text-emerald-400 pl-4'
                  }`}
                  onClick={() => setSelectedEducation(index)}
                >
                  {edu.institution}
                </div>
              ))}
            </div>
          </div>

          {/* Right Content */}
          <div className="flex-1">
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl font-medium text-slate-200 mb-3">
                {educationData[selectedEducation].degree} @ <span className="text-emerald-400">{educationData[selectedEducation].institution}</span>
              </h3>

              <div className="text-slate-400 mb-2 font-mono text-sm">
                {educationData[selectedEducation].year}
              </div>

              <div className="text-slate-400 mb-6 md:mb-8 font-mono text-sm">
                {educationData[selectedEducation].location}
              </div>

              {/* Education Details */}
              <div className="space-y-4 md:space-y-6">
                <div className="flex">
                  <span className="text-emerald-400 mr-3 md:mr-4 mt-1 flex-shrink-0">▸</span>
                  <p className="text-slate-300 leading-relaxed text-sm md:text-base">
                    Branch - {educationData[selectedEducation].branch}
                  </p>
                </div>

                <div className="flex">
                  <span className="text-emerald-400 mr-3 md:mr-4 mt-1 flex-shrink-0">▸</span>
                  <p className="text-slate-300 leading-relaxed text-sm md:text-base">
                    Aggregate - {educationData[selectedEducation].aggregate}
                  </p>
                </div>

                <div className="flex">
                  <span className="text-emerald-400 mr-3 md:mr-4 mt-1 flex-shrink-0">▸</span>
                  <p className="text-slate-300 leading-relaxed text-sm md:text-base">
                    University - {educationData[selectedEducation].university}
                  </p>
                </div>

                <div className="flex">
                  <span className="text-emerald-400 mr-3 md:mr-4 mt-1 flex-shrink-0">▸</span>
                  <p className="text-slate-300 leading-relaxed text-sm md:text-base">
                    Medium - {educationData[selectedEducation].medium}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;
