import React from 'react';
import { Link } from 'react-router-dom';
import { Lightbulb, Fan, Cable, Power, ShieldCheck, ToggleLeft } from 'lucide-react';
import { Category } from '../types';

// Use the enum values for links to ensure they match exact strings in Shop.tsx
const categories = [
  { name: 'Lighting', icon: Lightbulb, description: 'Brighten up your space.', path: `/shop?category=${encodeURIComponent(Category.LIGHTING)}` },
  { name: 'Fans', icon: Fan, description: 'Stay cool and comfortable.', path: `/shop?category=${encodeURIComponent(Category.COOLING)}` },
  { name: 'Wires & Cables', icon: Cable, description: 'Reliable power connections.', path: `/shop?category=${encodeURIComponent(Category.WIRING)}` },
  { name: 'Switches', icon: ToggleLeft, description: 'Modern modular switches.', path: `/shop?category=${encodeURIComponent(Category.ACCESSORIES)}` },
  { name: 'Security', icon: ShieldCheck, description: 'Protect your property.', path: `/shop?category=${encodeURIComponent(Category.SECURITY)}` },
  { name: 'Power', icon: Power, description: 'Stabilizers & Backup.', path: `/shop?category=${encodeURIComponent(Category.POWER)}` },
];

const CategoryHighlight: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Explore Our Categories</h2>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          Discover a diverse range of high-quality electronics tailored for your every need.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, index) => (
            <Link 
              to={cat.path} 
              key={index} 
              className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 flex flex-col items-center text-center transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-blue-300 group"
            >
              <div className="p-4 bg-blue-100 rounded-full mb-6 group-hover:bg-blue-200 transition-colors">
                <cat.icon className="h-10 w-10 text-blue-600 group-hover:text-blue-700 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{cat.name}</h3>
              <p className="text-gray-600 mb-4">{cat.description}</p>
              <span className="inline-flex items-center text-blue-600 font-semibold group-hover:text-blue-800 transition-colors">
                Shop Now <svg className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryHighlight;