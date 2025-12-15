import React from 'react';
import { ZoomIn } from 'lucide-react';

const galleryItems = [
  { id: 1, src: 'https://images.unsplash.com/photo-1558002038-1091a166111c?w=800&auto=format&fit=crop&q=60', alt: 'Smart Home Hub', category: 'Smart Home' },
  { id: 2, src: 'https://images.unsplash.com/photo-1544724569-5f546fd6dd2d?w=800&auto=format&fit=crop&q=60', alt: 'Industrial Wiring Setup', category: 'Wiring' },
  { id: 3, src: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&auto=format&fit=crop&q=60', alt: 'Modern LED Lighting', category: 'Lighting' },
  { id: 4, src: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=60', alt: 'Precision Tools', category: 'Tools' },
  { id: 5, src: 'https://images.unsplash.com/photo-1618423696510-1c098dfc274b?w=800&auto=format&fit=crop&q=60', alt: 'Ceiling Fan Installation', category: 'Cooling' },
  { id: 6, src: 'https://images.unsplash.com/photo-1631553127988-3444073a4b73?w=800&auto=format&fit=crop&q=60', alt: 'Circuit Board Design', category: 'Custom' },
  { id: 7, src: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&auto=format&fit=crop&q=60', alt: 'Solar Panel Integration', category: 'Energy' },
  { id: 8, src: 'https://images.unsplash.com/photo-1558494949-ef526b01201b?w=800&auto=format&fit=crop&q=60', alt: 'Data Center Cabling', category: 'Wiring' },
];

const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredItems = selectedCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const categories = ['All', ...Array.from(new Set(galleryItems.map(item => item.category)))];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Banner for Gallery */}
      <div className="relative bg-slate-900 text-white py-24 text-center shadow-lg overflow-hidden">
        <div className="absolute inset-0 z-0">
             <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" alt="Gallery Background" className="w-full h-full object-cover opacity-30" />
             <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-indigo-900/80"></div>
        </div>
        <div className="relative z-10">
            <h1 className="text-5xl font-extrabold tracking-tight mb-4">Our Project Gallery</h1>
            <p className="text-xl max-w-3xl mx-auto opacity-90">
            Showcasing our high-quality products in action and successful client projects.
            </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Category Filter */}
        <div className="mb-12 text-center flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-md transform scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="relative overflow-hidden rounded-xl shadow-lg group transform transition-transform hover:scale-105 duration-300 bg-gray-200"
            >
              <img 
                src={item.src} 
                alt={item.alt} 
                className="w-full h-64 object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <h3 className="text-lg font-bold text-white mb-1">{item.alt}</h3>
                <p className="text-xs text-gray-300 uppercase tracking-wider">{item.category}</p>
                <div className="absolute top-4 right-4 p-2 bg-blue-600 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 shadow-lg">
                  <ZoomIn className="h-5 w-5" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20 bg-white rounded-lg border-2 border-dashed border-gray-200 mt-12">
            <p className="text-xl text-gray-500">No items found for this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GalleryPage;