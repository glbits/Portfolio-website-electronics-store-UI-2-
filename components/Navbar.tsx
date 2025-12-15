import React from 'react';
import { ShoppingCart, Zap, Menu, X, Phone } from 'lucide-react'; // Added Phone icon
import { NavLink, Link } from 'react-router-dom';
import { APP_NAME } from '../constants';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/shop' },
    { name: 'Services', path: '/services' }, // New link
    { name: 'About', path: '/about' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-slate-950 text-white sticky top-0 z-50 shadow-lg border-b border-blue-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <Zap className="h-8 w-8 text-blue-500 mr-2 group-hover:rotate-12 transition-transform duration-300" />
            <span className="font-bold text-2xl tracking-tight text-white">{APP_NAME}</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-6 items-center">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `relative px-3 py-2 text-sm font-medium transition-colors group ${
                    isActive 
                      ? 'text-blue-400' 
                      : 'text-gray-300 hover:text-white'
                  }`
                }
                end={link.path === '/'}
              >
                {link.name}
              </NavLink>
            ))}
            
            {/* CTA Button */}
            <Link 
              to="/contact" // Link to the contact page or a specific service
              className="ml-4 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full text-sm font-semibold shadow-md hover:from-blue-700 hover:to-cyan-700 transition-all transform hover:scale-105 flex items-center group"
            >
              <Phone className="h-4 w-4 mr-2 group-hover:animate-pulse" /> Get a Quote
            </Link>

            {/* Cart Button */}
            <button 
              onClick={onCartClick}
              className="relative p-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors group"
              aria-label="View shopping cart"
            >
              <ShoppingCart className="h-5 w-5 text-white" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-slate-950">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-4">
             <button 
              onClick={onCartClick}
              className="relative p-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors"
              aria-label="View shopping cart"
            >
              <ShoppingCart className="h-5 w-5 text-white" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-slate-950">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-slate-900 pb-4 border-t border-blue-900/50">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                    isActive 
                      ? 'text-blue-400 bg-slate-800' 
                      : 'text-gray-300 hover:text-white hover:bg-slate-700'
                  }`
                }
                end={link.path === '/'}
              >
                {link.name}
              </NavLink>
            ))}
            <Link 
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="block w-full text-left px-3 py-2 mt-2 rounded-md text-base font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors flex items-center justify-center"
            >
              <Phone className="h-5 w-5 mr-2" /> Get a Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;