import React from 'react';
import { Plus, Star } from 'lucide-react';
import { Product } from '../types';
import { CURRENCY } from '../constants';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden group">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center text-xs font-bold text-slate-800 shadow-sm">
          <Star className="h-3 w-3 text-yellow-500 mr-1 fill-current" />
          {product.rating}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex-grow">
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-1 rounded-sm">
              {product.category}
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-2 leading-tight">{product.name}</h3>
            <p className="text-gray-500 text-sm mt-2 line-clamp-2">{product.description}</p>
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-gray-400 text-xs">Price</span>
            <span className="text-xl font-bold text-slate-900">{CURRENCY}{product.price.toFixed(2)}</span>
          </div>
          
          <button 
            onClick={() => onAddToCart(product)}
            className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors shadow-md active:scale-95"
            aria-label="Add to cart"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;