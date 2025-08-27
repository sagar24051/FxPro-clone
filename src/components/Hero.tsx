import React, { useEffect } from 'react';
import { TrendingUp, Shield, Award, Play } from 'lucide-react';
import { gsap } from 'gsap';

const Hero: React.FC = () => {
  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.fromTo('.hero-title', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out' }
    )
    .fromTo('.hero-subtitle', 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
      '-=0.5'
    )
    .fromTo('.hero-buttons', 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
      '-=0.3'
    )
    .fromTo('.hero-stats', 
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out' },
      '-=0.3'
    );

    // Floating animation for hero elements
    gsap.to('.floating', {
      y: -10,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'power2.inOut',
      stagger: 0.2
    });
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden pt-20 ">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(6, 182, 212, 0.3) 0%, transparent 50%)`
        }}></div>
      </div>

      <div className="container mx-auto px-4 pt-12 pb-20 ">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h1 className="hero-title text-5xl lg:text-7xl font-bold text-white leading-tight">
              Trade with
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"> Confidence</span>
            </h1>
            
            <p className="hero-subtitle text-xl text-slate-300 leading-relaxed max-w-lg">
              Access global financial markets with award-winning platforms, competitive spreads, and institutional-grade execution.
            </p>

            <div className="hero-buttons flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105">
                Start Trading Now
              </button>
              <button className="border-2 border-cyan-500 text-cyan-400 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-cyan-500 hover:text-white transition-all duration-300 flex items-center justify-center space-x-2">
                <Play size={20} />
                <span>Watch Demo</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="hero-stats text-center">
                <div className="text-3xl font-bold text-cyan-400">2M+</div>
                <div className="text-slate-400">Active Traders</div>
              </div>
              <div className="hero-stats text-center">
                <div className="text-3xl font-bold text-cyan-400">190+</div>
                <div className="text-slate-400">Countries</div>
              </div>
              <div className="hero-stats text-center">
                <div className="text-3xl font-bold text-cyan-400">$10B+</div>
                <div className="text-slate-400">Monthly Volume</div>
              </div>
            </div>
          </div>

          {/* Right Content - Platform Preview */}
          <div className="relative">
            <div className="floating bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 shadow-2xl border border-slate-700">
              {/* Mock Trading Interface */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-white font-semibold">EUR/USD</h3>
                  <span className="text-green-400 text-sm">+0.0012</span>
                </div>
                
                <div className="text-4xl font-bold text-white">1.0845</div>
                
                <div className="grid grid-cols-2 gap-4">
                  <button className="bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                    SELL
                  </button>
                  <button className="bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                    BUY
                  </button>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Spread:</span>
                    <span className="text-white">0.8 pips</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Leverage:</span>
                    <span className="text-white">1:500</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Icons */}
            <div className="absolute -top-4 -right-4 floating bg-gradient-to-r from-cyan-500 to-blue-600 p-3 rounded-full">
              <TrendingUp size={24} className="text-white" />
            </div>
            <div className="absolute -bottom-4 -left-4 floating bg-gradient-to-r from-green-500 to-emerald-600 p-3 rounded-full">
              <Shield size={24} className="text-white" />
            </div>
            <div className="absolute top-1/2 -right-8 floating bg-gradient-to-r from-purple-500 to-pink-600 p-3 rounded-full">
              <Award size={24} className="text-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;