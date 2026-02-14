import React from "react";
import { PORTFOLIO_DATA } from "../../app/portfolio";

export const Education = () => {
  const { education } = PORTFOLIO_DATA;

  return (
    <section className="relative w-full py-24 bg-gradient-to-r from-cyan-500 to-blue-600" id="education">
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex items-center gap-6 mb-16">
          <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-xl">
             <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
             </svg>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Education</h2>
        </div>

        {/* Cards */}
        <div className="grid gap-8 max-w-4xl">
          {education.map((edu, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
              <h3 className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">{edu.institution}</h3>
              <p className="text-xl text-slate-700 font-medium mb-6">{edu.degree}</p>
              
              <div className="flex flex-wrap gap-4">
                <span className="px-6 py-2 rounded-full bg-cyan-50 text-cyan-700 font-bold text-sm border border-cyan-100 shadow-sm">
                  {edu.period}
                </span>
                <span className="px-6 py-2 rounded-full bg-blue-50 text-blue-700 font-bold text-sm border border-blue-100 shadow-sm">
                  {edu.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skewed Triangle Divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-[60px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M1200 120L0 120 0 0 1200 120z" className="fill-white"></path>
        </svg>
      </div>
    </section>
  );
};