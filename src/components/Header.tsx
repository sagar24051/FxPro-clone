import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Globe, User, Search } from 'lucide-react';
import { gsap } from 'gsap';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    gsap.fromTo('.header', 
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out' }
    );
  }, []);

  const handleDropdownToggle = (dropdown: string) => {
    if (activeDropdown === dropdown) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(dropdown);
    }
  };

  const closeDropdown = () => {
    setActiveDropdown(null);
    window.open("https://www.google.com/", "_blank");
  };

  const tradingItems = [
    { title: 'Forex Trading', desc: 'Trade 70+ currency pairs with tight spreads' },
    { title: 'CFD Trading', desc: 'Access global markets with leverage' },
    { title: 'Commodities', desc: 'Gold, Silver, Oil and more' },
    { title: 'Indices', desc: 'Major global stock indices' },
    { title: 'Cryptocurrencies', desc: 'Bitcoin, Ethereum and top cryptos' },
    { title: 'Shares CFDs', desc: 'Trade popular stocks as CFDs' }
  ];

  const platformItems = [
    { title: 'MetaTrader 4', desc: 'World\'s most popular trading platform' },
    { title: 'MetaTrader 5', desc: 'Next-generation multi-asset platform' },
    { title: 'cTrader', desc: 'Advanced ECN trading platform' },
    { title: 'FXPro Edge', desc: 'Our proprietary trading platform' },
    { title: 'Mobile Trading', desc: 'Trade on iOS and Android' },
    { title: 'WebTrader', desc: 'Browser-based trading' }
  ];

  const accountItems = [
    { title: 'MT4 Instant', desc: 'Market maker account with fixed spreads' },
    { title: 'MT4 Market', desc: 'Variable spreads from 0.6 pips' },
    { title: 'MT5 Instant', desc: 'Multi-asset trading account' },
    { title: 'cTrader', desc: 'ECN account with raw spreads' },
    { title: 'Demo Account', desc: 'Risk-free practice trading' },
    { title: 'Islamic Account', desc: 'Swap-free trading accounts' }
  ];

  const aboutItems = [
    { title: 'About FXPro', desc: 'Learn about our company' },
    { title: 'Why FXPro', desc: 'Reasons to choose us' },
    { title: 'Regulation', desc: 'Our regulatory framework' },
    { title: 'Awards', desc: 'Industry recognition' },
    { title: 'Careers', desc: 'Join our team' },
    { title: 'Contact Us', desc: 'Get in touch' }
  ];

  const DropdownMenu = ({ items, isOpen }: { items: any[], isOpen: boolean }) => (
    <div className={`absolute top-full left-0 w-80 bg-white shadow-2xl rounded-lg border border-slate-200 transition-all duration-300 ${
      isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
    }`}>
      <div className="p-2">
        {items.map((item, index) => (
          <a
            key={index}
            href="#"
            className="block p-4 rounded-lg hover:bg-slate-50 transition-colors group"
            onClick={closeDropdown}
          >
            <div className="font-semibold text-slate-900 group-hover:text-cyan-600 transition-colors">
              {item.title}
            </div>
            <div className="text-sm text-slate-600 mt-1">{item.desc}</div>
          </a>
        ))}
      </div>
    </div>
  );

  return (
    <header className={`header fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">FX</span>
            </div>
            <span className="text-slate-900 font-bold text-xl">Pro</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <div className="relative group">
              <button 
                className="text-slate-700 hover:text-cyan-600 flex items-center space-x-1 transition-colors py-2"
                onClick={() => handleDropdownToggle('trading')}
                onMouseEnter={() => setActiveDropdown('trading')}
              >
                <span className="font-medium">Trading</span>
                <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'trading' ? 'rotate-180' : ''}`} />
              </button>
              <div onMouseLeave={closeDropdown}>
                <DropdownMenu items={tradingItems} isOpen={activeDropdown === 'trading'} />
              </div>
            </div>

            <div className="relative group">
              <button 
                className="text-slate-700 hover:text-cyan-600 flex items-center space-x-1 transition-colors py-2"
                onClick={() => handleDropdownToggle('platforms')}
                onMouseEnter={() => setActiveDropdown('platforms')}
              >
                <span className="font-medium">Platforms</span>
                <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'platforms' ? 'rotate-180' : ''}`} />
              </button>
              <div onMouseLeave={closeDropdown}>
                <DropdownMenu items={platformItems} isOpen={activeDropdown === 'platforms'} />
              </div>
            </div>

            <div className="relative group">
              <button 
                className="text-slate-700 hover:text-cyan-600 flex items-center space-x-1 transition-colors py-2"
                onClick={() => handleDropdownToggle('accounts')}
                onMouseEnter={() => setActiveDropdown('accounts')}
              >
                <span className="font-medium">Accounts</span>
                <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'accounts' ? 'rotate-180' : ''}`} />
              </button>
              <div onMouseLeave={closeDropdown}>
                <DropdownMenu items={accountItems} isOpen={activeDropdown === 'accounts'} />
              </div>
            </div>

            <a href="#" className="text-slate-700 hover:text-cyan-600 transition-colors font-medium py-2">
              Markets
            </a>
            <a href="#" className="text-slate-700 hover:text-cyan-600 transition-colors font-medium py-2">
              Education
            </a>

            <div className="relative group">
              <button 
                className="text-slate-700 hover:text-cyan-600 flex items-center space-x-1 transition-colors py-2"
                onClick={() => handleDropdownToggle('about')}
                onMouseEnter={() => setActiveDropdown('about')}
              >
                <span className="font-medium">About</span>
                <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'about' ? 'rotate-180' : ''}`} />
              </button>
              <div onMouseLeave={closeDropdown}>
                <DropdownMenu items={aboutItems} isOpen={activeDropdown === 'about'} />
              </div>
            </div>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <button className="p-2 text-slate-600 hover:text-cyan-600 transition-colors">
              <Search size={20} />
            </button>
            <button className="flex items-center space-x-1 text-slate-600 hover:text-cyan-600 transition-colors">
              <Globe size={16} />
              <span className="text-sm">EN</span>
            </button>
            <button className="flex items-center space-x-2 text-slate-700 hover:text-cyan-600 transition-colors px-4 py-2 rounded-lg hover:bg-slate-50">
              <User size={16} />
              <span className="font-medium">Client Login</span>
            </button>
            <button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 font-medium">
              Open Account
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-slate-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200">
            <nav className="py-4 space-y-2">
              <div className="space-y-2">
                <button 
                  className="w-full text-left px-4 py-3 text-slate-700 hover:text-cyan-600 hover:bg-slate-50 rounded-lg transition-colors flex items-center justify-between"
                  onClick={() => handleDropdownToggle('mobile-trading')}
                >
                  <span className="font-medium">Trading</span>
                  <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'mobile-trading' ? 'rotate-180' : ''}`} />
                </button>
                {activeDropdown === 'mobile-trading' && (
                  <div className="pl-4 space-y-1">
                    {tradingItems.map((item, index) => (
                      <a key={index} href="#" className="block px-4 py-2 text-sm text-slate-600 hover:text-cyan-600">
                        {item.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <button 
                  className="w-full text-left px-4 py-3 text-slate-700 hover:text-cyan-600 hover:bg-slate-50 rounded-lg transition-colors flex items-center justify-between"
                  onClick={() => handleDropdownToggle('mobile-platforms')}
                >
                  <span className="font-medium">Platforms</span>
                  <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'mobile-platforms' ? 'rotate-180' : ''}`} />
                </button>
                {activeDropdown === 'mobile-platforms' && (
                  <div className="pl-4 space-y-1">
                    {platformItems.map((item, index) => (
                      <a key={index} href="#" className="block px-4 py-2 text-sm text-slate-600 hover:text-cyan-600">
                        {item.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <button 
                  className="w-full text-left px-4 py-3 text-slate-700 hover:text-cyan-600 hover:bg-slate-50 rounded-lg transition-colors flex items-center justify-between"
                  onClick={() => handleDropdownToggle('mobile-accounts')}
                >
                  <span className="font-medium">Accounts</span>
                  <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'mobile-accounts' ? 'rotate-180' : ''}`} />
                </button>
                {activeDropdown === 'mobile-accounts' && (
                  <div className="pl-4 space-y-1">
                    {accountItems.map((item, index) => (
                      <a key={index} href="#" className="block px-4 py-2 text-sm text-slate-600 hover:text-cyan-600">
                        {item.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <a href="#" className="block px-4 py-3 text-slate-700 hover:text-cyan-600 hover:bg-slate-50 rounded-lg transition-colors font-medium">
                Markets
              </a>
              <a href="#" className="block px-4 py-3 text-slate-700 hover:text-cyan-600 hover:bg-slate-50 rounded-lg transition-colors font-medium">
                Education
              </a>

              <div className="space-y-2">
                <button 
                  className="w-full text-left px-4 py-3 text-slate-700 hover:text-cyan-600 hover:bg-slate-50 rounded-lg transition-colors flex items-center justify-between"
                  onClick={() => handleDropdownToggle('mobile-about')}
                >
                  <span className="font-medium">About</span>
                  <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'mobile-about' ? 'rotate-180' : ''}`} />
                </button>
                {activeDropdown === 'mobile-about' && (
                  <div className="pl-4 space-y-1">
                    {aboutItems.map((item, index) => (
                      <a key={index} href="#" className="block px-4 py-2 text-sm text-slate-600 hover:text-cyan-600">
                        {item.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="px-4 pt-4 border-t border-slate-200 space-y-3">
                <button className="w-full flex items-center justify-center space-x-2 text-slate-700 hover:text-cyan-600 py-3 border border-slate-300 rounded-lg hover:border-cyan-500 transition-all">
                  <User size={16} />
                  <span className="font-medium">Client Login</span>
                </button>
                <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-lg font-medium">
                  Open Account
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;