import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  const footerLinks = {
    'Trading': [
      'Forex Trading',
      'CFD Trading',
      'Commodity Trading',
      'Index Trading',
      'Crypto Trading'
    ],
    'Platforms': [
      'MetaTrader 4',
      'MetaTrader 5',
      'Mobile Trading',
      'Web Trading',
      'API Trading'
    ],
    'Company': [
      'About FXPro',
      'Careers',
      'News & Updates',
      'Awards',
      'Partnership'
    ],
    'Support': [
      'Help Center',
      'Contact Us',
      'Live Chat',
      'Video Tutorials',
      'Webinars'
    ]
  };

  const regulations = [
    'Regulated by CySEC (License 078/07)',
    'Regulated by FCA (Reference 509956)',
    'Regulated by SCB (License SIA-F176)',
    'Regulated by DFSA (Reference F003484)'
  ];

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Logo and Contact */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">FX</span>
              </div>
              <span className="text-white font-bold text-xl">Pro</span>
            </div>
            
            <p className="text-slate-400 mb-6 leading-relaxed">
              FXPro is a leading international online forex broker offering trading in forex, 
              indices, commodities and CFDs on a world-class trading platform.
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-slate-400">
                <Phone size={16} />
                <span>+357 25 050 122</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-400">
                <Mail size={16} />
                <span>support@fxpro.com</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-400">
                <MapPin size={16} />
                <span>1st Floor, Zephyr House, Cyprus</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link, index) => (
                  <li key={index}>
                    <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Regulatory Information */}
        <div className="border-t border-slate-800 pt-8 mb-8">
          <h3 className="font-semibold mb-4">Regulatory Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-400">
            {regulations.map((regulation, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-cyan-500 rounded-full flex-shrink-0"></div>
                <span>{regulation}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Warning */}
        <div className="bg-slate-800 rounded-lg p-6 mb-8">
          <h4 className="font-semibold text-yellow-400 mb-3">Risk Warning</h4>
          <p className="text-sm text-slate-400 leading-relaxed">
            CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. 
            73.16% of retail investor accounts lose money when trading CFDs with this provider. You should 
            consider whether you understand how CFDs work and whether you can afford to take the high risk 
            of losing your money.
          </p>
        </div>

        {/* Social Links and Bottom Footer */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-4 mb-4 md:mb-0">
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Instagram size={20} />
              </a>
            </div>

            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-slate-400">
              <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Terms & Conditions</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Cookie Policy</a>
              <span>© 2024 FXPro. All rights reserved.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;