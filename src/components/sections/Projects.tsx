import React from "react";
import { PORTFOLIO_DATA } from "../../app/portfolio";
import { SocialWireIcon } from "../ui/iconography";

export const Projects = () => {
  const { projects } = PORTFOLIO_DATA;

  return (
    <section className="w-full py-32 bg-white" id="projects">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center">
             {/* Laptop Icon */}
             <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
             </svg>
          </div>
          <h2 className="text-4xl font-bold text-blue-600">Projects</h2>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 ease-out border border-slate-100 flex flex-col">
              <h3 className="text-2xl font-bold text-slate-800 mb-4">{project.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-8 grow">
                {project.description}
              </p>
              
              {/* <div className="flex gap-4 mt-auto">
                <a href={project.github || "#"} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 text-white rounded-2xl hover:bg-slate-900 transition-colors font-medium">
                  <SocialWireIcon label="GitHub" className="w-5 h-5" />
                  GitHub
                </a>
                <a href={project.demo || "#"} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-sky-500 text-white rounded-2xl hover:bg-sky-600 transition-colors font-medium">
                  Demo
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </a>
              </div> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
