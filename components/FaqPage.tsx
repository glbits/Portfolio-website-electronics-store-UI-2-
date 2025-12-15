import React from 'react';

const FaqPage: React.FC = () => {
  const faqs = [
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, Mastercard, American Express), UPI (Unified Payments Interface), Net Banking, and popular digital wallets. All transactions are secure and encrypted."
    },
    {
      question: "What is your shipping policy?",
      answer: "We offer pan-India shipping. Standard shipping typically takes 3-7 business days across India, depending on your location. Expedited options are also available for select regions. Shipping costs are calculated at checkout based on package weight and destination."
    },
    {
      question: "Can I return a product if I'm not satisfied?",
      answer: "Yes, we offer a 30-day money-back guarantee on most products from the date of delivery. Items must be returned in their original, unopened condition and packaging. Please refer to our detailed return policy page for specifics on eligibility and process."
    },
    {
      question: "Do you offer international shipping?",
      answer: "Currently, we primarily serve customers within India. We do not offer international shipping at this moment, but we are actively exploring options to expand our global reach soon. Stay tuned for updates!"
    },
    {
      question: "How can I track my order?",
      answer: "Once your order has shipped, you will receive an email confirmation containing a tracking number and a direct link to the carrier's website. You can also log into your ElectroTech account on our website to view your order status and tracking information."
    },
    {
      question: "Are your products covered by a warranty?",
      answer: "Most of our products come with a comprehensive manufacturer's warranty. The duration and terms of the warranty vary by product and manufacturer. Please refer to the specific product page for warranty details or contact our customer support team for assistance."
    },
    {
      question: "Do you provide installation services?",
      answer: "Yes, for select products and regions, we offer professional installation services. Please check the product description or contact our sales team to inquire about installation availability and pricing in your area."
    },
    {
      question: "How do I contact customer support?",
      answer: "You can reach our customer support team via email at support@electrotech.in, by phone at +91 98765 43210, or through the contact form on our website. Our team is available from 9 AM to 6 PM IST, Monday to Saturday."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-4xl font-extrabold text-slate-900 text-center mb-4">
        Frequently Asked Questions
      </h2>
      <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto">
        Find answers to the most common questions about our products, services, and policies.
      </p>
      
      <div className="space-y-6">
        {faqs.map((faq, index) => (
          <details 
            key={index} 
            className="bg-white rounded-xl shadow-md p-6 border border-gray-100 cursor-pointer group hover:shadow-lg transition-shadow duration-200"
          >
            <summary className="flex justify-between items-center text-xl font-bold text-slate-800 focus:outline-none py-1">
              {faq.question}
              <svg 
                className="w-5 h-5 text-blue-600 transform group-open:rotate-180 transition-transform duration-200" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </summary>
            <p className="mt-4 text-gray-700 leading-relaxed pt-2 border-t border-gray-100 group-open:animate-fade-in">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
};

export default FaqPage;