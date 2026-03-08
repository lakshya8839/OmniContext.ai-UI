import Hero from './components/Hero';
import Features from './components/Features';
import VideoSection from './components/VideoSection';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Hero />
      <Features />
      <VideoSection />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
