
import React from 'react';
import { ArrowRight, Star, Waves } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20 lg:pt-0">
      
      {/* --- Dynamic Background Elements (Specific to Hero) --- */}
      
      {/* 1. Gradient Orbs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-20 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-pool-aqua/20 rounded-full blur-[100px] animate-float opacity-60"></div>
        <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-pool-blue/20 rounded-full blur-[80px] animate-float opacity-50" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* 2. Animated Water Waves at Bottom */}
      <div className="absolute bottom-0 left-0 w-full h-[25vh] -z-10 pointer-events-none overflow-hidden leading-none">
        {/* Back Wave */}
        <div className="absolute bottom-0 left-0 w-[200%] h-full animate-wave-slow opacity-30">
          <svg viewBox="0 0 2880 320" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-pool-aqua">
            <path d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1440,176C1536,171,1632,213,1728,229.3C1824,245,1920,235,2016,213.3C2112,192,2208,160,2304,149.3C2400,139,2496,149,2592,160C2688,171,2784,181,2832,186.7L2880,192L2880,320L2832,320C2784,320,2688,320,2592,320C2496,320,2400,320,2304,320C2208,320,2112,320,2016,320C1920,320,1824,320,1728,320C1632,320,1536,320,1440,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
        {/* Front Wave */}
        <div className="absolute bottom-0 left-0 w-[200%] h-[80%] animate-wave-fast opacity-40">
           <svg viewBox="0 0 2880 320" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-pool-blue">
            <path d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,213.3C1248,235,1344,213,1440,192C1536,171,1632,149,1728,160C1824,171,1920,213,2016,224C2112,235,2208,213,2304,192C2400,171,2496,149,2592,133.3C2688,117,2784,107,2832,101.3L2880,96L2880,320L2832,320C2784,320,2688,320,2592,320C2496,320,2400,320,2304,320C2208,320,2112,320,2016,320C1920,320,1824,320,1728,320C1632,320,1536,320,1440,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
      </div>
      
      {/* --- Main Content --- */}
      <div className="container mx-auto px-6 relative z-10 h-full flex flex-col justify-center">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-0">
          
          {/* Text Content - Left Side */}
          <div className="flex-1 lg:max-w-[45%] text-center lg:text-left z-20 pt-10 lg:pt-0">
            
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-pool-blue/20 rounded-full text-pool-blue font-bold text-xs uppercase tracking-widest mb-6 animate-slide-up opacity-0 shadow-lg shadow-pool-blue/5">
              <Star className="w-4 h-4 fill-current animate-pulse" />
              #1 Rated in Beverly Hills
            </div>
            
            {/* Headline */}
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-pool-dark mb-6 leading-none tracking-tight">
              <span className="block animate-slide-up opacity-0 [animation-delay:200ms]">Pure Water,</span>
              {/* Added pb-4 to fix clipper descenders on "Luxury" */}
              <span className="block text-gradient-shimmer animate-slide-up opacity-0 [animation-delay:400ms] pb-3">Pure Luxury.</span>
            </h1>
            
            {/* Subtext */}
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed font-light animate-slide-up opacity-0 [animation-delay:600ms]">
              We don't just clean pools; we curate crystal-clear sanctuaries. Experience the <span className="font-bold text-pool-blue">gold standard</span> in aquatic care.
            </p>
            
            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up opacity-0 [animation-delay:800ms]">
              <button className="px-8 py-4 bg-pool-blue text-white font-bold rounded-full shadow-xl shadow-pool-blue/30 hover:bg-pool-aqua transition-all hover:-translate-y-1 hover:shadow-2xl flex items-center justify-center gap-3 group text-lg">
                Schedule Service
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white/80 backdrop-blur text-pool-dark border border-white font-bold rounded-full hover:bg-white transition-all shadow-lg shadow-slate-200/50 hover:shadow-xl text-lg">
                View Pricing
              </button>
            </div>

            {/* Social Proof */}
            <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 animate-slide-up opacity-0 [animation-delay:1000ms]">
               <div className="flex -space-x-4">
                 {[1,2,3,4].map((i) => (
                   <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-md">
                     <img src={`https://picsum.photos/100?random=${i+10}`} alt="Client" className="w-full h-full object-cover" />
                   </div>
                 ))}
               </div>
               <div className="text-sm font-bold text-slate-500 leading-tight text-left">
                 <span className="text-pool-dark text-base">500+</span> <br/> Happy Clients
               </div>
            </div>
          </div>

          {/* Hero Image / Composition - Right Side (Expanded) */}
          <div className="flex-1 relative w-full h-full min-h-[500px] lg:min-h-[700px] animate-pop-in opacity-0 [animation-delay:400ms] flex items-center justify-center lg:justify-center overflow-visible">
            
            {/* Liquid Morphing Image Container - Bigger Size */}
            <div className="relative z-10 w-full h-full flex items-center justify-center lg:translate-x-10">
               {/* Increased max-w and width to fill right side */}
               <div className="relative w-[90%] md:w-[80%] lg:w-[120%] aspect-square lg:aspect-auto lg:h-[80vh] rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] overflow-hidden shadow-2xl shadow-pool-blue/30 animate-morph border-8 border-white/40 backdrop-blur-sm">
                  <img 
                    src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=2000" 
                    alt="Sparkling blue pool" 
                    className="w-full h-full object-cover scale-110"
                  />
                  {/* Internal Shine Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-pool-blue/30 via-transparent to-white/20 pointer-events-none mix-blend-overlay"></div>
               </div>

                {/* Floating Detail Card 1 - Positioned relative to this larger container area */}
                <div className="absolute top-[15%] right-[5%] lg:right-[15%] z-20 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl animate-float [animation-delay:2s] hidden md:block max-w-[200px]">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-pool-blue rounded-full flex items-center justify-center text-white">
                    <Waves className="w-6 h-6" />
                    </div>
                    <div>
                    <div className="text-xs font-bold text-slate-400 uppercase">Clarity</div>
                    <div className="text-xl font-bold text-pool-dark">99.9%</div>
                    </div>
                </div>
                </div>

                {/* Floating Detail Card 2 - Positioned to ensure overlap with image */}
                <div className="absolute bottom-[20%] left-[5%] lg:left-[5%] z-20 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl animate-float [animation-delay:1.5s] hidden md:block">
                <div className="flex items-center gap-4 mb-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <div>
                    <div className="font-bold text-pool-dark">pH Balanced</div>
                    <div className="text-xs text-slate-400">Perfect 7.4 Reading</div>
                    </div>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden w-40">
                    <div className="h-full bg-green-500 w-[95%]"></div>
                </div>
                </div>

            </div>
          </div>
        </div>
      </div>
      
    </section>
  );
};

export default Hero;
