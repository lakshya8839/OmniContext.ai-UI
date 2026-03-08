import { Download, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div id="hero" className="relative overflow-hidden min-h-screen flex flex-col justify-between">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-transparent pointer-events-none" />

      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse-soft" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse-soft delay-300" />
      </div>

      <nav className={`relative z-10 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between w-full transition-smooth ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <a href="#hero" className="flex items-center gap-3 animate-slide-left">
          <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center hover-lift border border-white/10">
            <img src="/logo.png" alt="OmniContext Logo" className="w-full h-full object-cover" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            OmniContext
          </span>
        </a>
        <a href="https://github.com/lakshya8839/OmniContext.ai/archive/refs/heads/main.zip" className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-smooth flex items-center gap-2 hover:shadow-lg hover:shadow-blue-500/25 animate-slide-right text-white">
          <Download className="w-4 h-4" />
          Install Extension
        </a>
      </nav>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center flex-grow flex flex-col justify-center">
        <div className={`inline-block mb-6 px-4 py-2 bg-blue-600/10 border border-blue-500/20 rounded-full text-sm text-blue-400 mx-auto transition-smooth ${isVisible ? 'animate-slide-down' : 'opacity-0'}`}>
          Browser Extension
        </div>

        <h1 className={`text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight transition-smooth ${isVisible ? 'animate-slide-up delay-100' : 'opacity-0'}`}>
          DEBUG SMARTER,
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent animate-pulse-soft">
            SOLVE FASTER
          </span>
        </h1>

        <p className={`text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed transition-smooth ${isVisible ? 'animate-slide-up delay-200' : 'opacity-0'}`}>
          AI-powered developer assistant that provides intelligent code analysis, visual context extraction,
          and real-time debugging assistance right in your browser.
        </p>

        <div className={`flex flex-col md:flex-row items-center justify-center gap-4 transition-smooth ${isVisible ? 'animate-slide-up delay-300' : 'opacity-0'}`}>
          <a href="https://github.com/lakshya8839/OmniContext.ai/archive/refs/heads/main.zip" className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-lg font-semibold transition-smooth transform hover:scale-105 flex items-center gap-2 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 text-white">
            <div className="w-5 h-5 rounded overflow-hidden flex items-center justify-center border border-white/20 transition-transform group-hover:rotate-12">
              <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
            </div>
            Add to Chrome
            <ArrowRight className="w-4 h-4 transition-smooth group-hover:translate-x-1" />
          </a>
          <a href="#how-it-works" className="group px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-lg font-semibold transition-smooth backdrop-blur-sm hover-lift text-white">
            Watch Demo
          </a>
        </div>

        <div className={`mt-16 text-sm text-gray-500 transition-smooth ${isVisible ? 'animate-fade-in delay-400' : 'opacity-0'}`}>
          Free for developers • Works with GitHub, Stack Overflow & more
        </div>

        <div className={`mt-20 transition-smooth ${isVisible ? 'animate-float' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 text-gray-400 text-sm">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            Join thousands of developers already using OmniContext
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}
