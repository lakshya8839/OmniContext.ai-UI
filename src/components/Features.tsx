import { Code, Zap, Eye, Shield, History, Target } from 'lucide-react';
import { useEffect, useState } from 'react';

const features = [
  {
    icon: Target,
    title: 'Problem Detection',
    description: 'Automatically identifies issues in your code, GitHub repositories, and Stack Overflow discussions with intelligent analysis.',
    color: 'from-red-500 to-orange-500',
  },
  {
    icon: Code,
    title: 'Root Cause Analysis',
    description: 'Deep dive into code structures and algorithms to pinpoint the exact source of bugs and performance bottlenecks.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Zap,
    title: 'Suggested Fixes',
    description: 'Get actionable solutions and code suggestions that you can implement immediately to resolve issues.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Eye,
    title: 'Visual Context',
    description: 'Analyze entire pages visually to extract code, logic, and UI structures for comprehensive understanding.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: History,
    title: 'Analysis History',
    description: 'Track all your debugging sessions and analysis results with complete history and timestamps.',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Your code and analysis data stay private. All processing happens securely with enterprise-grade encryption.',
    color: 'from-indigo-500 to-blue-500',
  },
];

export default function Features() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div id="features" className="relative max-w-7xl mx-auto px-6 py-24">
      <div className="absolute inset-0 bg-gradient-to-t from-blue-600/5 via-transparent to-transparent pointer-events-none" />

      <div className={`text-center mb-16 transition-smooth ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Powerful Features for
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Modern Developers</span>
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Everything you need to debug smarter and code faster, all in one intelligent browser extension.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`group relative p-8 bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.05] hover:border-white/10 rounded-2xl transition-all duration-500 hover-lift ${isVisible ? `animate-slide-up delay-${(index + 1) * 100}` : 'opacity-0'
              }`}
            style={{
              animationDelay: isVisible ? `${index * 0.1}s` : '0s',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-blue-500/0 transition-all duration-500" />
            </div>

            <div className="relative">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-xl font-semibold mb-3 transition-colors duration-500 group-hover:text-blue-300">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed transition-colors duration-500 group-hover:text-gray-300">{feature.description}</p>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-2xl" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
