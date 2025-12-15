import React from 'react';
import { Settings, Lightbulb, Cable, Wrench, Handshake, ShieldQuestion, ArrowRight } from 'lucide-react'; // Added ArrowRight import
import { Link } from 'react-router-dom';

const services = [
  {
    icon: Settings,
    title: 'Professional Installation',
    description: 'Expert installation services for all your electronic devices, ensuring optimal performance and safety.',
    details: ['Smart Home Systems', 'Security Cameras', 'Lighting Fixtures', 'Networking Setup'],
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800'
  },
  {
    icon: Handshake,
    title: 'Technical Consultation',
    description: 'Get personalized advice from our specialists on product selection, system design, and project planning.',
    details: ['Product Selection Guidance', 'System Design & Integration', 'Energy Efficiency Audits', 'Custom Project Planning'],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'
  },
  {
    icon: Wrench,
    title: 'Repair & Maintenance',
    description: 'Reliable repair and routine maintenance to extend the lifespan of your valuable electronic equipment.',
    details: ['Component Level Repair', 'Preventative Maintenance', 'Software Diagnostics', 'On-site Support'],
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800'
  },
  {
    icon: ShieldQuestion,
    title: 'Warranty & Support',
    description: 'Comprehensive warranty management and after-sales support to ensure your peace of mind.',
    details: ['Warranty Claims Assistance', 'Extended Warranty Options', '24/7 Technical Helpline', 'Troubleshooting Guides'],
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=800'
  },
];

const ServicesPage: React.FC = () => {
  return (
    <div className="bg-gray-50">
      {/* Hero Banner for Services */}
      <div className="relative bg-blue-900 text-white py-24 text-center shadow-lg overflow-hidden">
        <div className="absolute inset-0 z-0">
             <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop" alt="Services Background" className="w-full h-full object-cover opacity-20" />
             <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-cyan-900/90"></div>
        </div>
        <div className="relative z-10">
            <h1 className="text-5xl font-extrabold tracking-tight mb-4">Our Professional Services</h1>
            <p className="text-xl max-w-3xl mx-auto opacity-90">
            Beyond products, we offer a suite of expert services to ensure your electronics perform seamlessly and reliably.
            </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-16">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`flex flex-col lg:flex-row items-center gap-10 bg-white rounded-xl shadow-xl p-8 border border-gray-100 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="lg:w-1/2">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="rounded-lg shadow-md w-full h-72 object-cover object-center transform transition-transform hover:scale-105 duration-300"
                />
              </div>
              <div className="lg:w-1/2 text-center lg:text-left">
                <div className="inline-flex p-3 bg-blue-100 rounded-full mb-4">
                  <service.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">{service.title}</h2>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">{service.description}</p>
                <ul className="text-gray-600 list-disc list-inside space-y-2 text-md">
                  {service.details.map((detail, dIndex) => (
                    <li key={dIndex} className="flex items-center">
                      <svg className="w-4 h-4 text-blue-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                      {detail}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="mt-8 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full text-white bg-blue-600 hover:bg-blue-700 shadow-md transition-colors">
                    Request Service <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;