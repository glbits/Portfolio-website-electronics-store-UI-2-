import { Product } from '../types';
import { PRODUCTS as SEED_PRODUCTS } from '../constants';

// --- CONFIGURATION ---
// In a real app, use import.meta.env.VITE_API_URL
const API_URL = 'http://localhost:5000/api';

// --- FALLBACK MOCK DATABASE (For when backend is offline) ---
const DB_KEYS = {
  PRODUCTS: 'electrotech_db_products',
  MESSAGES: 'electrotech_db_messages',
};

// Initialize Mock DB
if (typeof window !== 'undefined') {
  if (!localStorage.getItem(DB_KEYS.PRODUCTS)) {
    localStorage.setItem(DB_KEYS.PRODUCTS, JSON.stringify(SEED_PRODUCTS));
  }
}

// Helper to simulate network delay for fallback
const mockDelay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- API SERVICE ---
export const api = {
  /**
   * Fetch all products
   * Tries to fetch from Backend API first.
   * Falls back to LocalStorage if backend is down.
   */
  getProducts: async (): Promise<Product[]> => {
    try {
      const response = await fetch(`${API_URL}/products`);
      if (!response.ok) throw new Error('Backend unavailable');
      const data = await response.json();
      return data;
    } catch (error) {
      console.warn("⚠️ Backend offline, using mock data:", error);
      // Fallback Logic
      await mockDelay(500);
      const data = localStorage.getItem(DB_KEYS.PRODUCTS);
      return data ? JSON.parse(data) : SEED_PRODUCTS;
    }
  },

  /**
   * Fetch featured products (Top 4)
   */
  getFeaturedProducts: async (): Promise<Product[]> => {
    try {
      const response = await fetch(`${API_URL}/products/featured`);
      if (!response.ok) throw new Error('Backend unavailable');
      const data = await response.json();
      return data;
    } catch (error) {
      console.warn("⚠️ Backend offline, using mock data for featured items");
      // Fallback Logic
      await mockDelay(500);
      const data = localStorage.getItem(DB_KEYS.PRODUCTS);
      const allProducts = data ? JSON.parse(data) : SEED_PRODUCTS;
      return allProducts.slice(0, 4);
    }
  },

  /**
   * Submit Contact Form
   */
  submitContactForm: async (formData: { name: string; email: string; message: string }): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (!response.ok) throw new Error('Submission failed');
      return await response.json();
    } catch (error) {
      console.warn("⚠️ Backend offline, saving message locally");
      // Fallback Logic
      await mockDelay(800);
      const currentMessages = JSON.parse(localStorage.getItem(DB_KEYS.MESSAGES) || '[]');
      const newMessage = {
        id: Date.now().toString(),
        ...formData,
        timestamp: new Date().toISOString(),
        status: 'new (offline)'
      };
      localStorage.setItem(DB_KEYS.MESSAGES, JSON.stringify([...currentMessages, newMessage]));
      return { success: true, message: "Message saved locally (Backend Offline)." };
    }
  }
};