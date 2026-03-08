import { Github, Twitter, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <footer className="relative border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        <div className={`grid md:grid-cols-4 gap-12 mb-12 transition-smooth ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
          <div className="md:col-span-2">
            <a href="#hero" className="flex items-center gap-3 mb-4 group cursor-pointer">
              <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center border border-white/10 transition-transform group-hover:scale-110 group-hover:rotate-6">
                <img src="/logo.png" alt="OmniContext Logo" className="w-full h-full object-cover" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                OmniContext
              </span>
            </a>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              AI-powered developer assistant that helps you debug smarter and solve problems faster.
              Available as a browser extension for Chrome.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://github.com/lakshya8839/OmniContext.ai" target="_blank" rel="noopener noreferrer" className="group w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all hover-lift text-white">
                <Github className="w-5 h-5 transition-transform group-hover:rotate-12" />
              </a>
              <a href="https://twitter.com/omnicontext" target="_blank" rel="noopener noreferrer" className="group w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all hover-lift text-white">
                <Twitter className="w-5 h-5 transition-transform group-hover:rotate-12" />
              </a>
              <a href="mailto:contact@omnicontext.ai" className="group w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all hover-lift text-white">
                <Mail className="w-5 h-5 transition-transform group-hover:rotate-12" />
              </a>
            </div>
          </div>

          <div className={`transition-smooth ${isVisible ? 'animate-slide-up delay-100' : 'opacity-0'}`}>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#features" className="hover:text-white transition-colors duration-300 group flex items-center gap-2">
                <span className="w-0 group-hover:w-2 h-1 bg-blue-500 transition-all rounded" />
                Features
              </a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors duration-300 group flex items-center gap-2">
                <span className="w-0 group-hover:w-2 h-1 bg-blue-500 transition-all rounded" />
                How it Works
              </a></li>
              <li><a href="#cta" className="hover:text-white transition-colors duration-300 group flex items-center gap-2">
                <span className="w-0 group-hover:w-2 h-1 bg-blue-500 transition-all rounded" />
                Get Started
              </a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300 group flex items-center gap-2">
                <span className="w-0 group-hover:w-2 h-1 bg-blue-500 transition-all rounded" />
                Changelog
              </a></li>
            </ul>
          </div>

          <div className={`transition-smooth ${isVisible ? 'animate-slide-up delay-200' : 'opacity-0'}`}>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors duration-300 group flex items-center gap-2">
                <span className="w-0 group-hover:w-2 h-1 bg-purple-500 transition-all rounded" />
                Documentation
              </a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300 group flex items-center gap-2">
                <span className="w-0 group-hover:w-2 h-1 bg-purple-500 transition-all rounded" />
                API Reference
              </a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300 group flex items-center gap-2">
                <span className="w-0 group-hover:w-2 h-1 bg-purple-500 transition-all rounded" />
                Support
              </a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300 group flex items-center gap-2">
                <span className="w-0 group-hover:w-2 h-1 bg-purple-500 transition-all rounded" />
                Blog
              </a></li>
            </ul>
          </div>
        </div>

        <div className={`pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400 transition-smooth ${isVisible ? 'animate-fade-in delay-300' : 'opacity-0'}`}>
          <p>&copy; 2026 OmniContext.ai. All rights reserved.</p>
          <div className="flex items-center gap-6 flex-wrap justify-center">
            <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
