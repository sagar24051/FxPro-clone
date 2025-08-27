import React, { useEffect, useRef } from 'react';
import { Shield, Zap, Globe, Award, HeadphonesIcon, TrendingUp } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Features: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.fromTo('.feature-card', 
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
        }
      }
    );
  }, []);

  const features = [
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'Regulated & Secure',
      description: 'Multi-jurisdictional regulation with tier-1 banking partners and segregated client funds',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: 'Lightning Fast',
      description: 'Ultra-low latency execution with average speeds under 13ms and 99.9% uptime',
      color: 'from-yellow-500 to-orange-600'
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: 'Global Markets',
      description: 'Access to 100+ instruments across forex, commodities, indices, and cryptocurrencies',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: 'Award Winning',
      description: '50+ international awards for excellence in trading services and customer satisfaction',
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: <HeadphonesIcon className="w-12 h-12" />,
      title: '24/5 Support',
      description: 'Round-the-clock multilingual support from trading experts in 20+ languages',
      color: 'from-indigo-500 to-purple-600'
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: 'Advanced Tools',
      description: 'Professional-grade charting, analysis tools, and market insights for informed trading',
      color: 'from-red-500 to-rose-600'
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Why Choose FXPro
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Experience the difference with our institutional-grade trading infrastructure and world-class service
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="feature-card group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-200">
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;