import React, { useEffect, useRef } from 'react';
import { ArrowRight, ShieldCheck, Truck, Zap, Lightbulb, Wrench, Sprout } from 'lucide-react'; // Added more icons
import { useNavigate } from 'react-router-dom';

const Hero: React.FC = () => {
  const navigate = useNavigate();
  const parallaxRef = useRef<HTMLDivElement>(null);
  const parallaxForegroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current && parallaxForegroundRef.current) {
        const scrolled = window.scrollY;
        // Adjust these values for more/less parallax effect
        parallaxRef.current.style.transform = `translateY(${scrolled * 0.4}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative overflow-hidden min-h-[85vh] flex items-center justify-center bg-slate-900">
      {/* Background Image - Parallax layer 1 */}
      <div 
        ref={parallaxRef} 
        className="absolute inset-0 z-0" 
      >
        <img 
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop" 
          alt="Advanced Electronics Background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-blue-900/30 mix-blend-multiply"></div>
      </div>
      
      {/* Background decoration - Animated Gradient Shapes (Parallax layer 2) */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-20 w-full">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          <div className="mb-12 lg:mb-0 text-center lg:text-left">
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-blue-400/30 bg-blue-500/10 backdrop-blur-sm">
              <span className="text-blue-300 font-semibold text-sm tracking-wide uppercase">Premier Electronics Partner</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4 drop-shadow-lg">
              Power Up Your World with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">ElectroTech</span>
            </h1>
            <p className="text-xl text-blue-100 font-medium mb-6 drop-shadow-md">Innovate. Connect. Power Your World.</p> {/* Tagline */}
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl lg:mx-0 mx-auto leading-relaxed">
              Your one-stop destination for premium electronics, electrical components, and smart home solutions. Professional grade quality for everyone.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={() => navigate('/shop')}
                className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-base font-bold rounded-full text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 md:text-lg transition-all transform hover:scale-105 shadow-lg shadow-blue-500/30 group"
              >
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => navigate('/about')}
                className="inline-flex justify-center items-center px-8 py-4 border-2 border-gray-500 text-base font-bold rounded-full text-gray-200 hover:bg-white/10 hover:border-white md:text-lg transition-colors backdrop-blur-sm"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Redesigned Feature Cards (Glassmorphism) */}
          <div ref={parallaxForegroundRef} className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10 pt-8 lg:pt-0">
             <div className="bg-slate-800/40 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-xl hover:-translate-y-2 hover:bg-slate-800/60 transition-all duration-300 group">
                <Lightbulb className="h-10 w-10 text-yellow-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white mb-2">Energy Efficient</h3>
                <p className="text-gray-300 text-sm">Latest tech to save on your bills with eco-friendly solutions.</p>
             </div>
             <div className="bg-slate-800/40 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-xl hover:-translate-y-2 hover:bg-slate-800/60 transition-all duration-300 group">
                <ShieldCheck className="h-10 w-10 text-green-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white mb-2">Safety Certified</h3>
                <p className="text-gray-300 text-sm">All products meet rigorous ISO and safety standards.</p>
             </div>
             <div className="bg-slate-800/40 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-xl hover:-translate-y-2 hover:bg-slate-800/60 transition-all duration-300 group col-span-full sm:col-span-1">
                <Truck className="h-10 w-10 text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white mb-2">Fast Delivery</h3>
                <p className="text-gray-300 text-sm">Same day dispatch on orders placed before 2 PM.</p>
             </div>
             <div className="bg-slate-800/40 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-xl hover:-translate-y-2 hover:bg-slate-800/60 transition-all duration-300 group col-span-full sm:col-span-1">
                <Wrench className="h-10 w-10 text-purple-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white mb-2">Expert Support</h3>
                <p className="text-gray-300 text-sm">Dedicated team of engineers for your technical needs.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;