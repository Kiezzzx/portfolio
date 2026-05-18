import React from "react";
import { PORTFOLIO_DATA } from "../../app/portfolio";
import { SocialWireIcon } from "../ui/iconography";

export const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-r from-sky-500 to-blue-900 text-white py-24" id="contact">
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
            <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-bold">Melbourne, Australia</span>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4 pt-4">
            {PORTFOLIO_DATA.socials.map((social) => {
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-2xl text-sky-700 hover:text-sky-800 hover:scale-110 transition-all duration-200 shadow-sm hover:shadow-md"
                  aria-label={social.label}
                >
                  <SocialWireIcon label={social.label} className="w-6 h-6" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Right Avatar */}
        <div className="relative">
          <div className="w-48 h-48 rounded-2xl border-4 border-amber-300 overflow-hidden bg-white shadow-sm flex items-center justify-center">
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
