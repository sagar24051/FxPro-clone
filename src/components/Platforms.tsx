import React, { useEffect, useRef } from 'react';
import { Monitor, Smartphone, Globe, Download } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Platforms: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.fromTo('.platform-card', 
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
        }
      }
    );

    gsap.fromTo('.section-title', 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
        }
      }
    );
  }, []);

  const platforms = [
    {
      icon: <Monitor size={48} />,
      title: 'MetaTrader 4',
      description: 'The world\'s most popular trading platform with advanced charting and expert advisors.',
      features: ['Advanced Charts', 'Expert Advisors', 'One-Click Trading', 'Mobile Alerts'],
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: <Globe size={48} />,
      title: 'MetaTrader 5',
      description: 'Next-generation platform with enhanced features and multi-asset trading capabilities.',
      features: ['21 Timeframes', 'Depth of Market', 'Economic Calendar', 'Advanced Orders'],
      image: 'https://images.pexels.com/photos/159888/pexels-photo-159888.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: <Smartphone size={48} />,
      title: 'Mobile Trading',
      description: 'Trade on the go with our award-winning mobile apps for iOS and Android.',
      features: ['Real-time Quotes', 'Full Functionality', 'Push Notifications', 'Touch ID Login'],
      image: 'https://images.pexels.com/photos/347135/pexels-photo-347135.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Trading Platforms
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Choose from our suite of professional trading platforms designed for every trading style
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {platforms.map((platform, index) => (
            <div key={index} className="platform-card group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-200">
                {/* Platform Image */}
                <div className="relative mb-6 overflow-hidden rounded-xl">
                  <img 
                    src={platform.image} 
                    alt={platform.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
                  <div className="absolute top-4 left-4 text-cyan-400">
                    {platform.icon}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-3">{platform.title}</h3>
                <p className="text-slate-600 mb-6">{platform.description}</p>

                {/* Features */}
                <ul className="space-y-2 mb-8">
                  {platform.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-slate-700">
                      <div className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex space-x-3">
                  <button className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-700 transition-all duration-300">
                    Try Now
                  </button>
                  <button className="px-4 py-3 border-2 border-slate-300 rounded-lg hover:border-cyan-500 hover:text-cyan-600 transition-all duration-300">
                    <Download size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Platforms;