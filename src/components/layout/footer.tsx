import React from "react";
import { PORTFOLIO_DATA } from "../../app/portfolio";

export const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-r from-sky-500 to-blue-900 text-white py-24">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Left Content */}
        <div className="flex flex-col items-center md:items-start space-y-6 text-center md:text-left max-w-xl">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Reach out to me!
          </h2>
          <p className="text-lg text-blue-100 leading-relaxed">
            Discussing a project or just want to say hi? <br/>
            <span className="font-bold text-white tracking-wide">MY INBOX IS OPEN FOR ALL</span>
          </p>
          
          {/* Location Label */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-slate-800 shadow-sm">
            <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-bold">Melbourne, Australia</span>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4 pt-4">
            {PORTFOLIO_DATA.socials.map((social) => {
              const label = social.label.toLowerCase();
              let icon = null;
              let colorClass = "text-gray-700";

              if (label.includes("linkedin")) {
                colorClass = "text-[#0077b5]";
                icon = (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                );
              } else if (label.includes("github")) {
                colorClass = "text-[#333]";
                icon = (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                );
              } else if (label.includes("email") || label.includes("gmail")) {
                colorClass = "text-[#EA4335]";
                icon = (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819v-5.818l-5.455 3.455-5.455-3.455v5.818h-3.818c-.904 0-1.636-.732-1.636-1.636v-13.909c0-.904.732-1.636 1.636-1.636h3.818l6.545 4.364 6.545-4.364h3.818c.904 0 1.636.732 1.636 1.636z"/></svg>
                );
              } else {
                icon = <span className="font-bold text-lg">{social.label[0]}</span>;
              }

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 bg-white rounded-full ${colorClass} hover:scale-110 transition-transform duration-200 shadow-lg`}
                  aria-label={social.label}
                >
                  {icon}
                </a>
              );
            })}
          </div>
        </div>

        {/* Right Avatar */}
        <div className="relative">
          <div className="w-48 h-48 rounded-full border-4 border-yellow-400 overflow-hidden bg-white shadow-2xl flex items-center justify-center">
             {/* Placeholder for avatar since no image URL is provided in context */}
             <span className="text-6xl font-bold text-slate-300">
                {PORTFOLIO_DATA.personal.name.charAt(0)}
             </span>
          </div>
        </div>

      </div>
      

    </footer>
  );
};