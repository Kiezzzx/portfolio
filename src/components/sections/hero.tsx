import React from "react";
import { PORTFOLIO_DATA } from "../../app/portfolio";
import { SocialWireIcon } from "../ui/iconography";

export const Hero = () => {
  const { personal, socials } = PORTFOLIO_DATA;

  return (
    <section className="relative w-full min-h-[55vh] bg-linear-to-br from-[#00C6FF] to-[#0040CC] flex items-center pt-32 pb-20 overflow-hidden" id="about">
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
              <span className="text-transparent bg-clip-text bg-linear-to-r from-white to-blue-100">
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
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-2xl flex items-center justify-center text-white bg-white/15 border border-white/30 backdrop-blur-xs transition-transform hover:scale-110 hover:bg-white/25 shadow-lg"
                  aria-label={social.label}
                >
                  <SocialWireIcon label={social.label} className="w-5 h-5" />
                </a>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="pt-4">
            <a
              href={personal.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-6 py-3 border border-white rounded-2xl font-bold text-sm tracking-wider hover:bg-white hover:text-blue-600 transition-all shadow-sm"
            >
              SEE MY RESUME
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </a>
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
          className="relative block w-[calc(100%+1.3px)] h-15"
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
