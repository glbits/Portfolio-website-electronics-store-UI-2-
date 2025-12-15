import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { APP_NAME } from '../constants';

interface FooterProps {
  // onNavigate prop is removed
}

const Footer: React.FC<FooterProps> = () => {
  return (
    <footer className="bg-slate-950 text-gray-300 border-t border-blue-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-white text-lg font-bold mb-4 flex items-center">
              <Zap className="h-6 w-6 text-blue-500 mr-2" /> {APP_NAME}
            </h3>
            <p className="text-sm leading-relaxed text-gray-400">
              Your trusted partner for all things electronic. From residential lighting to industrial machinery, we have it all. Innovate. Connect. Power Your World.
            </p>
            <div className="flex space-x-4 mt-6">
                <a href="#" className="hover:text-white transition-colors" aria-label="Facebook"><Facebook className="h-6 w-6" /></a>
                <a href="#" className="hover:text-white transition-colors" aria-label="Twitter"><Twitter className="h-6 w-6" /></a>
                <a href="#" className="hover:text-white transition-colors" aria-label="Instagram"><Instagram className="h-6 w-6" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4 text-md">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
              <li><Link to="/shop" className="hover:text-blue-400 transition-colors">Our Products</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Our Services</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/faq" className="hover:text-blue-400 transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-md">Contact Info</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 text-blue-500 flex-shrink-0" />
                <span>G-Block, Bandra Kurla Complex, Mumbai, Maharashtra 400051, India</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-2 text-blue-500 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-2 text-blue-500 flex-shrink-0" />
                <span>support@electrotech.in</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-md">Newsletter</h4>
            <p className="text-sm mb-4 text-gray-400">Stay updated with our latest products and exclusive offers.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-l-md focus:outline-none focus:border-blue-500 w-full text-sm text-gray-200 placeholder-gray-500"
                aria-label="Email for newsletter"
              />
              <button className="bg-blue-600 px-4 py-2 rounded-r-md text-white hover:bg-blue-700 font-medium text-sm transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.</p>
          {/* Social icons moved above for better grouping with brand info */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;