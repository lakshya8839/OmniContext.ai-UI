import { Download, ArrowRight, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function CTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div id="cta" className="relative max-w-7xl mx-auto px-6 py-24">
      <div
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-purple-600 p-12 md:p-16 text-center shadow-2xl transition-smooth ${isVisible ? 'animate-slide-up' : 'opacity-0'
          }`}
        onMouseMove={handleMouseMove}
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20" />

        <div className="absolute inset-0 overflow-hidden rounded-3xl">
          <div
            className="absolute w-96 h-96 bg-white/10 rounded-full filter blur-3xl pointer-events-none transition-all duration-300"
            style={{
              left: `${mousePosition.x - 192}px`,
              top: `${mousePosition.y - 192}px`,
            }}
          />
        </div>

        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 animate-shimmer pointer-events-none" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/10 border border-white/20 rounded-full text-white/80 animate-fade-in">
            <Zap className="w-4 h-4" />
            Limited Time Offer
          </div>

          <h2 className={`text-4xl md:text-5xl font-bold mb-6 transition-smooth ${isVisible ? 'animate-slide-down delay-100' : 'opacity-0'}`}>
            Ready to Transform Your
            <br />
            Development Workflow?
          </h2>
          <p className={`text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed transition-smooth ${isVisible ? 'animate-slide-up delay-200' : 'opacity-0'}`}>
            Join thousands of developers using OmniContext to debug smarter and ship code faster.
          </p>

          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-smooth ${isVisible ? 'animate-slide-up delay-300' : 'opacity-0'}`}>
            <a href="https://github.com/lakshya8839/OmniContext.ai/archive/refs/heads/main.zip" className="group relative px-8 py-4 bg-white text-blue-600 hover:bg-gray-100 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center gap-2 shadow-xl hover:shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 via-white/20 to-blue-400/0 group-hover:translate-x-full transition-transform duration-500" />
              <div className="w-5 h-5 rounded overflow-hidden flex items-center justify-center border border-blue-600/20 transition-transform group-hover:rotate-12">
                <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
              </div>
              Install Extension Now
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#" className="group px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 text-white rounded-lg font-semibold transition-all backdrop-blur-sm hover-lift">
              View Documentation
            </a>
          </div>

          <div className={`mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-sm text-blue-100 transition-smooth ${isVisible ? 'animate-fade-in delay-400' : 'opacity-0'}`}>
            <div className="flex items-center gap-2 hover:text-white transition-colors duration-300">
              <Download className="w-4 h-4 animate-float" />
              Free to install
            </div>
            <div className="w-1 h-1 rounded-full bg-blue-200 hidden sm:block" />
            <div className="hover:text-white transition-colors duration-300">No credit card required</div>
            <div className="w-1 h-1 rounded-full bg-blue-200 hidden sm:block" />
            <div className="hover:text-white transition-colors duration-300">Works instantly</div>
          </div>
        </div>
      </div>
    </div>
  );
}
