import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const footerSections = {
    "Products": ["Medica", "OnePicker", "OneRetail", "OneSalesman"],
    "Helpful Links": ["Home", "Products", "About Us", "Case Studies", "Pricing", "Contact"],
    "Policy Links": ["Privacy Policy", "Terms of Service"],
  };

  return (
    <footer className="bg-gradient-to-b from-[#1E3A8A] to-[#0F172A] text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6B35]/10 rounded-full blur-3xl -translate-y-32 translate-x-32"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#FF6B35]/5 rounded-full blur-3xl translate-y-24 -translate-x-24"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-3 lg:col-span-1">
            <div className="text-2xl font-bold mb-6 text-white">
              TORERO
            </div>
            <div className="flex space-x-4">
              <a href="https://facebook.com/torero" className="bg-white text-[#1E3A8A] p-2 rounded-full hover:bg-[#FF6B35] hover:text-white transition-colors">
                <Facebook size={16} />
              </a>
              <a href="https://twitter.com/torero" className="bg-white text-[#1E3A8A] p-2 rounded-full hover:bg-[#FF6B35] hover:text-white transition-colors">
                <Twitter size={16} />
              </a>
              <a href="https://instagram.com/torero" className="bg-white text-[#1E3A8A] p-2 rounded-full hover:bg-[#FF6B35] hover:text-white transition-colors">
                <Instagram size={16} />
              </a>
              <a href="https://linkedin.com/company/torero" className="bg-white text-[#1E3A8A] p-2 rounded-full hover:bg-[#FF6B35] hover:text-white transition-colors">
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="col-span-1 md:col-span-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 lg:col-span-4">
            {Object.entries(footerSections).map(([title, links]) => (
              <div key={title}>
                <h4 className="font-['Open_Sans'] font-bold text-lg mb-4 text-white">{title}</h4>
                <ul className="space-y-3">
                  {links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-gray-300 hover:text-[#FF6B35] text-sm transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            
            {/* Contact */}
            <div>
              <h4 className="font-['Open_Sans'] font-bold text-lg mb-4 text-white">Contact</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex gap-3">
                  <MapPin size={20} className="flex-shrink-0 mt-1 text-[#FF6B35]"/>
                  <span className="text-gray-300">Level 8, Tower A, Phoenix Mills Compound, Lower Parel, Mumbai, 400013</span>
                </li>
                <li className="flex gap-3 items-center">
                  <Phone size={16} className="text-[#FF6B35]"/>
                  <a href="tel:+919876543210" className="text-gray-300 hover:text-[#FF6B35] transition-colors">+91 98765 43210</a>
                </li>
                <li className="flex gap-3 items-center">
                  <Mail size={16} className="text-[#FF6B35]"/>
                  <a href="mailto:support@torero.com" className="text-gray-300 hover:text-[#FF6B35] transition-colors">support@torero.com</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-600 text-center text-gray-400 text-sm">
          <p>&copy; 2025 Torero Software. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
