import React from "react";

const TECH_STACK = [
  "Python", "Django", "JavaScript", "React", "Next.js", "AWS", "Heroku", "GitHub", "Docker"
];

const SKILLS = [
  "Building responsive Single-Page-Apps (SPA) & PWA in React.js",
  "Building RESTful APIs in Django & Django REST Framework",
  "Cloud-native development using AWS and Docker"
];

export const WhatIDo = () => {
  return (
    <section className="w-full py-28 bg-white" id="what-i-do">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">What I do</h2>
          <p className="text-sm font-bold tracking-widest text-slate-500 uppercase">
            Full Stack Developer
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column: Lottie Animation Placeholder */}
          <div className="flex justify-center order-2 md:order-1">
             <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
                {/* Abstract representation of coding/lottie */}
                <div className="absolute inset-0 bg-blue-50 rounded-full opacity-50 blur-3xl"></div>
                <svg className="w-64 h-64 text-blue-600 drop-shadow-2xl transform hover:scale-105 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    <circle cx="12" cy="12" r="10" strokeWidth="0.5" className="opacity-20" />
                </svg>
             </div>
          </div>

          {/* Right Column: Content */}
          <div className="space-y-10 order-1 md:order-2">
            <h3 className="text-3xl font-bold text-slate-800">Full Stack Development</h3>
            
            {/* Tech Badges */}
            <div className="flex flex-wrap gap-6 justify-center md:justify-start">
              {TECH_STACK.map((tech) => (
                <div key={tech} className="group relative" title={tech}>
                  <div className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 cursor-default">
                    {/* Using text as placeholder for icons */}
                    <span className="text-[10px] font-bold text-slate-600 text-center leading-tight px-1">
                        {tech}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bullet Points */}
            <ul className="space-y-4">
              {SKILLS.map((skill, index) => (
                <li key={index} className="flex items-start gap-3 text-lg text-slate-600">
                  <span className="mt-1 text-yellow-500">⚡</span>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
