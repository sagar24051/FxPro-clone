import React, { useEffect, useRef } from 'react';
import { Check, Star, Crown, Shield } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AccountTypes: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.fromTo('.account-card', 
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
  }, []);

  const accounts = [
    {
      name: 'Starter',
      icon: <Shield size={32} />,
      minDeposit: '$100',
      spread: 'From 1.2 pips',
      leverage: 'Up to 1:200',
      commission: 'No',
      features: [
        'MetaTrader 4 & 5',
        '50+ Currency Pairs',
        'Market Analysis',
        'Email Support',
        'Educational Resources'
      ],
      popular: false,
      gradient: 'from-slate-600 to-slate-700'
    },
    {
      name: 'Standard',
      icon: <Star size={32} />,
      minDeposit: '$500',
      spread: 'From 0.8 pips',
      leverage: 'Up to 1:400',
      commission: 'No',
      features: [
        'All Starter Features',
        '70+ Currency Pairs',
        'Advanced Analytics',
        'Priority Support',
        'Trading Signals',
        'VPS Hosting'
      ],
      popular: true,
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      name: 'Premium',
      icon: <Crown size={32} />,
      minDeposit: '$2,500',
      spread: 'From 0.3 pips',
      leverage: 'Up to 1:500',
      commission: 'From $3.50',
      features: [
        'All Standard Features',
        '100+ Instruments',
        'Raw Spreads',
        'Dedicated Manager',
        'Premium Research',
        'API Access',
        'Institutional Tools'
      ],
      popular: false,
      gradient: 'from-purple-600 to-pink-600'
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Account Types
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Choose the account that matches your trading style and experience level
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {accounts.map((account, index) => (
            <div key={index} className={`account-card relative ${account.popular ? 'transform scale-105' : ''}`}>
              {account.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              
              <div className={`bg-gradient-to-br ${account.gradient} rounded-2xl p-8 text-white h-full`}>
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-full mb-4">
                    {account.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{account.name}</h3>
                  <div className="text-3xl font-bold">{account.minDeposit}</div>
                  <div className="text-sm opacity-75">Minimum Deposit</div>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="opacity-75">Spreads</span>
                    <span className="font-semibold">{account.spread}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="opacity-75">Leverage</span>
                    <span className="font-semibold">{account.leverage}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="opacity-75">Commission</span>
                    <span className="font-semibold">{account.commission}</span>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {account.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <Check size={16} className="flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className="w-full bg-white text-slate-900 py-3 rounded-lg font-semibold hover:bg-slate-100 transition-colors">
                  Open {account.name} Account
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-slate-400 mb-4">
            All accounts come with negative balance protection and segregated funds
          </p>
          <a href="#" className="text-cyan-400 hover:text-cyan-300 underline">
            Compare all account features →
          </a>
        </div>
      </div>
    </section>
  );
};

export default AccountTypes;