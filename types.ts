export enum Category {
  ALL = 'All',
  LIGHTING = 'Lighting',
  COOLING = 'Fans', // Renamed for clarity based on user input, mapped to "Fans"
  WIRING = 'Wires & Cables',
  TOOLS = 'Tools',
  SMART_HOME = 'Smart Home',
  ACCESSORIES = 'Switches & Accessories',
  SECURITY = 'Security & Surveillance', // New
  POWER = 'Power' // New
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  description: string;
  image: string;
  rating: number;
  specs: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isLoading?: boolean;
}