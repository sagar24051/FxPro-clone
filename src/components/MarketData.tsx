import React, { useState, useEffect, useRef } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { gsap } from 'gsap';

const MarketData: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('Major Pairs');
  const tickerRef = useRef<HTMLDivElement>(null);

  const categories = ['Major Pairs', 'Minor Pairs', 'Commodities', 'Indices'];

  const marketData = {
    'Major Pairs': [
      { symbol: 'EUR/USD', price: '1.0845', change: '+0.0012', changePercent: '+0.11%', isPositive: true },
      { symbol: 'GBP/USD', price: '1.2687', change: '-0.0023', changePercent: '-0.18%', isPositive: false },
      { symbol: 'USD/JPY', price: '149.85', change: '+0.45', changePercent: '+0.30%', isPositive: true },
      { symbol: 'USD/CHF', price: '0.9123', change: '+0.0008', changePercent: '+0.09%', isPositive: true },
      { symbol: 'AUD/USD', price: '0.6534', change: '-0.0015', changePercent: '-0.23%', isPositive: false },
      { symbol: 'USD/CAD', price: '1.3678', change: '+0.0021', changePercent: '+0.15%', isPositive: true }
    ],
    'Minor Pairs': [
      { symbol: 'EUR/GBP', price: '0.8543', change: '+0.0018', changePercent: '+0.21%', isPositive: true },
      { symbol: 'EUR/JPY', price: '162.45', change: '-0.32', changePercent: '-0.20%', isPositive: false },
      { symbol: 'GBP/JPY', price: '190.12', change: '+0.87', changePercent: '+0.46%', isPositive: true },
      { symbol: 'AUD/JPY', price: '97.89', change: '+0.23', changePercent: '+0.24%', isPositive: true }
    ],
    'Commodities': [
      { symbol: 'Gold', price: '$2,035.40', change: '+12.80', changePercent: '+0.63%', isPositive: true },
      { symbol: 'Silver', price: '$24.67', change: '-0.15', changePercent: '-0.60%', isPositive: false },
      { symbol: 'Oil (WTI)', price: '$78.95', change: '+1.23', changePercent: '+1.58%', isPositive: true },
      { symbol: 'Natural Gas', price: '$2.456', change: '-0.034', changePercent: '-1.37%', isPositive: false }
    ],
    'Indices': [
      { symbol: 'S&P 500', price: '4,567.80', change: '+23.45', changePercent: '+0.52%', isPositive: true },
      { symbol: 'NASDAQ', price: '14,123.56', change: '+87.23', changePercent: '+0.62%', isPositive: true },
      { symbol: 'FTSE 100', price: '7,678.90', change: '-12.34', changePercent: '-0.16%', isPositive: false },
      { symbol: 'DAX', price: '16,234.78', change: '+45.67', changePercent: '+0.28%', isPositive: true }
    ]
  };

  useEffect(() => {
    const ticker = tickerRef.current;
    if (!ticker) return;

    gsap.to(ticker, {
      x: '-100%',
      duration: 30,
      ease: 'none',
      repeat: -1
    });
  }, []);

  useEffect(() => {
    gsap.fromTo('.market-item', 
      { x: 20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' }
    );
  }, [selectedCategory]);

  return (
    <section className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        {/* Market Ticker */}
        <div className="mb-12 overflow-hidden bg-slate-800 rounded-lg">
          <div ref={tickerRef} className="flex space-x-8 py-4 whitespace-nowrap">
            {marketData['Major Pairs'].map((item, index) => (
              <div key={index} className="flex items-center space-x-2 text-white">
                <span className="font-semibold">{item.symbol}</span>
                <span>{item.price}</span>
                <span className={`flex items-center space-x-1 ${
                  item.isPositive ? 'text-green-400' : 'text-red-400'
                }`}>
                  {item.isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  <span>{item.changePercent}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Live Market Data
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Real-time prices and market movements across all major financial instruments
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Market Data Table */}
        <div className="bg-slate-800 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-4 gap-4 p-4 border-b border-slate-700 text-slate-400 font-semibold">
            <div>Symbol</div>
            <div className="text-right">Price</div>
            <div className="text-right">Change</div>
            <div className="text-right">% Change</div>
          </div>
          
          {marketData[selectedCategory as keyof typeof marketData].map((item, index) => (
            <div key={index} className="market-item grid grid-cols-4 gap-4 p-4 border-b border-slate-700 last:border-b-0 hover:bg-slate-700/50 transition-colors">
              <div className="text-white font-semibold">{item.symbol}</div>
              <div className="text-right text-white">{item.price}</div>
              <div className={`text-right font-semibold ${
                item.isPositive ? 'text-green-400' : 'text-red-400'
              }`}>
                {item.change}
              </div>
              <div className={`text-right font-semibold flex items-center justify-end space-x-1 ${
                item.isPositive ? 'text-green-400' : 'text-red-400'
              }`}>
                {item.isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                <span>{item.changePercent}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105">
            View All Markets
          </button>
        </div>
      </div>
    </section>
  );
};

export default MarketData;