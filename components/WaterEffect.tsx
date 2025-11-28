
import React from 'react';

const WaterEffect: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      {/* Bright Base */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-50 to-white"></div>
      
      {/* Sunspots/Reflections */}
      <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-sky-200/30 rounded-full blur-[100px] animate-float"></div>
      <div className="absolute top-[40%] right-[-10%] w-[50vw] h-[50vw] bg-cyan-200/20 rounded-full blur-[80px] animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-[-10%] left-[20%] w-[40vw] h-[40vw] bg-blue-100/40 rounded-full blur-[60px] animate-float" style={{ animationDelay: '4s' }}></div>
      
      {/* Caustic Overlay Simulation - Lighter and brighter */}
      <svg className="absolute inset-0 w-full h-full opacity-20 mix-blend-overlay" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="waterTurbulence" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="turbulence" baseFrequency="0.01 0.02" numOctaves="2" seed="2" stitchTiles="stitch" />
            <feDisplacementMap in="SourceGraphic" scale="20" />
          </filter>
        </defs>
        <rect width="100%" height="100%" fill="transparent" />
        {/* Animated pattern via CSS usually, here simpler static texture that suggests water */}
        <pattern id="pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
           <path d="M0 0Q50 50 100 0T200 0" fill="none" stroke="#0ea5e9" strokeWidth="2" opacity="0.1"/>
        </pattern>
        <rect width="100%" height="100%" fill="url(#pattern)" />
      </svg>
      
      {/* Subtle Grain for texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
    </div>
  );
};

export default WaterEffect;
