import React from "react";

const SKILLS = [
  { label: "Frontend/Design", percentage: 85 },
  { label: "Backend", percentage: 90 },
  { label: "Programming", percentage: 95 },
];

export const Proficiency = () => {
  return (
    <section className="w-full py-32 bg-white" id="proficiency">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column: Proficiency Bars */}
          <div className="space-y-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800">Proficiency</h2>
            
            <div className="space-y-10">
              {SKILLS.map((skill) => (
                <div key={skill.label} className="space-y-3">
                  <div className="flex justify-between text-xl font-medium text-slate-600">
                    <span>{skill.label}</span>
                    <span>{skill.percentage}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden shadow-inner">
                    <div 
                      className="bg-blue-500 h-full rounded-full transition-all duration-1000 ease-out shadow-sm"
                      style={{ width: `${skill.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Lottie Animation Placeholder */}
          <div className="flex justify-center">
             <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
                {/* Abstract representation of skills/lottie */}
                <div className="absolute inset-0 bg-blue-50 rounded-full opacity-50 blur-3xl"></div>
                <svg className="w-64 h-64 text-blue-600 drop-shadow-2xl transform hover:scale-105 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    <circle cx="12" cy="12" r="10" strokeWidth="0.5" className="opacity-20" />
                </svg>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
