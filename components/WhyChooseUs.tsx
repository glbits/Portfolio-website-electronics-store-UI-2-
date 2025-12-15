import React from 'react';
import { Award, Headset, Leaf, DollarSign, Zap } from 'lucide-react'; // Changed Quality to Award

const reasons = [
  {
    icon: Award, // Changed to Award
    title: 'Uncompromising Quality',
    description: 'We source only the best components and products from trusted manufacturers, ensuring durability and performance.',
  },
  {
    icon: Headset,
    title: 'Dedicated Expert Support',
    description: 'Our team of electronics specialists is ready to assist you with technical advice, product selection, and troubleshooting.',
  },
  {
    icon: Leaf,
    title: 'Sustainable & Eco-Friendly',
    description: 'Committed to a greener future, we offer energy-efficient products and promote responsible recycling practices.',
  },
  {
    icon: DollarSign,
    title: 'Competitive Pricing',
    description: 'Get premium products without breaking the bank. We strive to offer the best value for your investment.',
  },
  {
    icon: Zap,
    title: 'Innovation at Your Fingertips',
    description: 'Stay ahead with cutting-edge technology and smart solutions that truly enhance your lifestyle and projects.',
  },
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-extrabold text-blue-400 mb-4">Why Choose ElectroTech?</h2>
        <p className="text-lg text-gray-300 mb-16 max-w-3xl mx-auto">
          We're more than just an electronics shop; we're your partner in innovation, reliability, and progress.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {reasons.map((reason, index) => (
            <div 
              key={index} 
              className="bg-slate-800 rounded-xl shadow-xl p-8 transform transition-all duration-300 hover:scale-105 hover:bg-slate-700 border border-blue-900/50"
            >
              <div className="p-4 bg-blue-600 rounded-full inline-flex mb-6 shadow-lg">
                <reason.icon className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{reason.title}</h3>
              <p className="text-gray-400 leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;