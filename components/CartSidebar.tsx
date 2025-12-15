import React from 'react';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';
import { CURRENCY } from '../constants';
import { Link } from 'react-router-dom'; // Import Link

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ 
  isOpen, 
  onClose, 
  items, 
  onRemoveItem, 
  onUpdateQuantity 
}) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-hidden" 
      role="dialog" 
      aria-modal="true" 
      aria-labelledby="cart-title"
    >
      <div className="absolute inset-0 bg-slate-950 bg-opacity-50 transition-opacity" onClick={onClose} aria-hidden="true" />
      
      <div className="fixed inset-y-0 right-0 max-w-md w-full flex">
        <div className="h-full w-full bg-white shadow-xl flex flex-col">
          {/* Header */}
          <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white flex justify-between items-center">
            <h2 id="cart-title" className="text-lg font-bold flex items-center">
              <ShoppingBag className="mr-2 h-5 w-5" />
              Your Cart
            </h2>
            <button 
              onClick={onClose} 
              className="text-white hover:text-gray-100"
              aria-label="Close cart"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <ShoppingBag className="h-16 w-16 text-gray-200 mb-4" />
                <p className="text-gray-500 text-lg">Your cart is empty.</p>
                <Link
                  to="/shop" 
                  onClick={onClose}
                  className="mt-4 text-blue-600 font-medium hover:text-blue-800"
                >
                  Start Shopping
                </Link>
              </div>
            ) : (
              <ul className="space-y-6">
                {items.map((item) => (
                  <li key={item.id} className="flex py-2">
                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <div className="ml-4 flex flex-1 flex-col">
                      <div>
                        <div className="flex justify-between text-base font-medium text-slate-900">
                          <h3 className="line-clamp-1">{item.name}</h3>
                          <p className="ml-4">{CURRENCY}{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                      </div>
                      <div className="flex flex-1 items-end justify-between text-sm">
                        <div className="flex items-center border border-gray-300 rounded-md">
                            <button 
                                className="px-2 py-1 hover:bg-gray-100 disabled:opacity-50 rounded-l"
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                disabled={item.quantity <= 1}
                                aria-label={`Decrease quantity of ${item.name}`}
                            >-</button>
                            <span className="px-2 py-1 font-medium border-x border-gray-300">{item.quantity}</span>
                            <button 
                                className="px-2 py-1 hover:bg-gray-100 rounded-r"
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                            >+</button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="font-medium text-red-500 hover:text-red-700 flex items-center transition-colors"
                          aria-label={`Remove ${item.name} from cart`}
                        >
                          <Trash2 className="h-4 w-4 mr-1" /> Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-gray-200 px-6 py-6 bg-slate-50">
              <div className="flex justify-between text-base font-medium text-slate-900 mb-4">
                <p>Subtotal</p>
                <p>{CURRENCY}{total.toFixed(2)}</p>
              </div>
              <p className="mt-0.5 text-sm text-gray-500 mb-6">
                Shipping and taxes calculated at checkout.
              </p>
              <button
                className="w-full flex items-center justify-center rounded-full border border-transparent bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3 text-base font-medium text-white shadow-md hover:from-blue-700 hover:to-cyan-700 transition-colors"
              >
                Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartSidebar;