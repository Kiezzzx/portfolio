import React from "react";
import { PORTFOLIO_DATA } from "../../app/portfolio";

export const Hero = () => {
  const { personal, socials } = PORTFOLIO_DATA;

  return (
    <section className="relative w-full min-h-[55vh] bg-gradient-to-br from-[#00C6FF] to-[#0040CC] flex items-center pt-32 pb-20 overflow-hidden">
      {/* Decorative Background Circles (Glassmorphism) */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-[100px] opacity-15 animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-white rounded-full mix-blend-overlay filter blur-[80px] opacity-10" />

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left Column: Text Content */}
        <div className="text-white space-y-6">
          <div className="space-y-2">
            <p className="text-xl font-serif italic opacity-90 tracking-wide">
              Hello world,
            </p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
              Hi all, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-100">
                {personal.name}
              </span>
            </h1>
          </div>

          <p className="text-lg text-blue-50 max-w-lg leading-relaxed font-light">
            {personal.description}
          </p>

          {/* Social Icons */}
          <div className="flex gap-4">
            {socials.map((social) => {
              const label = social.label.toLowerCase();
              // Determine color based on type (defaulting to dark for most, pink-red for instagram if it existed)
              let bgClass = "bg-slate-900 hover:bg-black";
              if (label.includes("instagram")) bgClass = "bg-pink-600 hover:bg-pink-700";

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${bgClass} w-10 h-10 rounded-full flex items-center justify-center text-white transition-transform hover:scale-110 shadow-lg`}
                  aria-label={social.label}
                >
                  {/* Simple Icon Mapping */}
                  {label.includes("linkedin") && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                  )}
                  {label.includes("github") && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                  )}
                  {(label.includes("email") || label.includes("gmail")) && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                  )}
                  {!label.includes("linkedin") && !label.includes("github") && !label.includes("email") && !label.includes("gmail") && (
                    <span className="font-bold text-xs">{social.label[0]}</span>
                  )}
                </a>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="pt-4">
            <button className="group flex items-center gap-3 px-6 py-3 border border-white rounded-lg font-bold text-sm tracking-wider hover:bg-white hover:text-blue-600 transition-all shadow-sm">
              SEE MY RESUME
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Right Column: Illustration */}
        <div className="relative hidden md:flex justify-center items-center scale-75">
          {/* Elliptical Shadow */}
          <div className="absolute bottom-0 w-3/4 h-8 bg-black/20 rounded-[100%] blur-md transform translate-y-4" />
          
          {/* Flat Illustration SVG */}
          <svg viewBox="0 0 600 500" className="w-full h-auto drop-shadow-xl transform hover:-translate-y-2 transition-transform duration-500">
            <defs>
              <linearGradient id="screenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
            
            {/* Desk */}
            <path d="M50,400 L550,400 L550,420 L50,420 Z" fill="#1e3a8a" />
            <path d="M80,420 L80,480 L100,480 L100,420 Z" fill="#172554" />
            <path d="M500,420 L500,480 L520,480 L520,420 Z" fill="#172554" />

            {/* Monitor Left */}
            <rect x="80" y="200" width="200" height="140" rx="8" fill="#1e40af" />
            <rect x="90" y="210" width="180" height="120" fill="url(#screenGrad)" />
            <rect x="170" y="340" width="20" height="60" fill="#1e3a8a" />
            <path d="M140,400 L220,400 L210,390 L150,390 Z" fill="#1e3a8a" />
            {/* Code Lines Left */}
            <rect x="100" y="225" width="80" height="6" rx="3" fill="white" opacity="0.5" />
            <rect x="100" y="240" width="120" height="6" rx="3" fill="white" opacity="0.3" />
            <rect x="100" y="255" width="100" height="6" rx="3" fill="white" opacity="0.3" />

            {/* Monitor Right */}
            <rect x="320" y="200" width="200" height="140" rx="8" fill="#1e40af" />
            <rect x="330" y="210" width="180" height="120" fill="url(#screenGrad)" />
            <rect x="410" y="340" width="20" height="60" fill="#1e3a8a" />
            <path d="M380,400 L460,400 L450,390 L390,390 Z" fill="#1e3a8a" />
            {/* Code Lines Right */}
            <rect x="340" y="225" width="60" height="6" rx="3" fill="white" opacity="0.5" />
            <rect x="340" y="240" width="140" height="6" rx="3" fill="white" opacity="0.3" />
            <rect x="340" y="255" width="110" height="6" rx="3" fill="white" opacity="0.3" />

            {/* Person (Back View) */}
            <path d="M250,450 L350,450 L340,320 L260,320 Z" fill="#2563eb" /> {/* Chair Back */}
            <circle cx="300" cy="280" r="35" fill="#bfdbfe" /> {/* Head */}
            <path d="M260,320 Q300,320 340,320 L360,420 L240,420 Z" fill="#3b82f6" /> {/* Body */}
            
            {/* Floating Gear Icon */}
            <g transform="translate(480, 150)">
              <circle cx="0" cy="0" r="20" fill="none" stroke="#fbbf24" strokeWidth="4" strokeDasharray="8 4" className="animate-spin-slow" />
              <circle cx="0" cy="0" r="8" fill="#fbbf24" />
            </g>
          </svg>
        </div>
      </div>

      {/* Wave Shape Divider */}
      <div className="absolute bottom-0 left-0 w-full leading-none rotate-180">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[60px]"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="#ffffff"
          ></path>
        </svg>
      </div>
    </section>
  );
};
