import { Play, Pause } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

export default function VideoSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const stats = [
    { value: '10x', label: 'Faster Debugging', gradient: 'from-blue-400 to-purple-400' },
    { value: '95%', label: 'Issue Detection Rate', gradient: 'from-purple-400 to-pink-400' },
    { value: '1000+', label: 'Active Developers', gradient: 'from-cyan-400 to-blue-400' },
  ];

  return (
    <div id="how-it-works" className="relative max-w-7xl mx-auto px-6 py-24 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse-soft" />
      <div className="absolute bottom-0 left-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse-soft delay-400" />

      <div className={`text-center mb-12 transition-smooth ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          See OmniContext.ai in Action
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Watch how OmniContext.ai revolutionizes your development workflow with intelligent debugging and analysis.
        </p>
      </div>

      <div className={`relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-white/10 shadow-2xl group transition-smooth ${isVisible ? 'animate-slide-up delay-100' : 'opacity-0'}`}>
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          poster="/logo.png"
          loop
          muted={false}
          onClick={togglePlay}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          <source src="/demo-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {!isPlaying && (
          <div 
            className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm hover:bg-black/30 transition-all duration-500 cursor-pointer z-10"
            onClick={togglePlay}
          >
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-2xl shadow-blue-500/50 group-hover:scale-125 group-hover:shadow-blue-500/80 transition-all duration-500 animate-pulse-soft">
              <Play className="w-8 h-8 text-white ml-1 transition-transform duration-500 group-hover:scale-110" fill="currentColor" />
            </div>
          </div>
        )}

        {isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="w-16 h-16 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center">
              <Pause className="w-6 h-6 text-white" fill="currentColor" />
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 opacity-20 pointer-events-none transition-opacity duration-500">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent)] animate-pulse-soft" />
        </div>
      </div>

      <div className={`mt-16 grid md:grid-cols-3 gap-8 text-center transition-smooth ${isVisible ? 'animate-slide-up delay-200' : 'opacity-0'}`}>
        {stats.map((stat, index) => (
          <div
            key={index}
            className="p-6 relative group cursor-pointer transition-smooth"
            onMouseEnter={() => setHoveredStat(index)}
            onMouseLeave={() => setHoveredStat(null)}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />

            <div className={`relative z-10 transition-all duration-500 ${hoveredStat === index ? 'scale-110' : 'scale-100'
              }`}>
              <div className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2 transition-transform duration-500`}>
                {stat.value}
              </div>
              <p className="text-gray-400 transition-colors duration-500 group-hover:text-white">
                {stat.label}
              </p>
            </div>

            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-500 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
