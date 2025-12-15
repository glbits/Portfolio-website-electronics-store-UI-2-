import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Loader2 } from 'lucide-react';
import { api } from '../services/api';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitMessage('');
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitMessage('Please fill in all fields.');
      setStatus('error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setSubmitMessage('Please enter a valid email address.');
      setStatus('error');
      return;
    }

    setStatus('submitting');

    try {
      // Connect to backend API
      const response = await api.submitContactForm(formData);
      
      if (response.success) {
        setStatus('success');
        setSubmitMessage(response.message);
        setFormData({ name: '', email: '', message: '' }); // Clear form
        
        // Reset success message after 5 seconds
        setTimeout(() => {
          setStatus('idle');
          setSubmitMessage('');
        }, 5000);
      }
    } catch (error) {
      setStatus('error');
      setSubmitMessage('Something went wrong connecting to the server. Please try again.');
    }
  };

  return (
    <div className="bg-gray-50">
       {/* Hero Banner for Contact */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-24 text-center shadow-lg">
        <h1 className="text-5xl font-extrabold tracking-tight mb-4">Contact ElectroTech</h1>
        <p className="text-xl max-w-3xl mx-auto opacity-90">
          We're here to help! Reach out to us for any inquiries, support, or feedback.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Contact Info Section */}
        <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
          <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center">
            <MessageSquare className="h-7 w-7 text-blue-600 mr-3" /> Get in Touch
          </h2>
          <p className="text-gray-700 mb-8 leading-relaxed">
            Whether you have a question about our products, need technical support, or just want to say hello, our team is ready to assist you.
          </p>

          <div className="space-y-6">
            <div className="flex items-center text-lg text-slate-800">
              <MapPin className="h-6 w-6 text-blue-600 mr-4 flex-shrink-0" />
              <span>G-Block, Bandra Kurla Complex, Mumbai, Maharashtra 400051, India</span>
            </div>
            <div className="flex items-center text-lg text-slate-800">
              <Phone className="h-6 w-6 text-blue-600 mr-4 flex-shrink-0" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center text-lg text-slate-800">
              <Mail className="h-6 w-6 text-blue-600 mr-4 flex-shrink-0" />
              <span>support@electrotech.in</span>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Send us a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={status === 'submitting'}
                required
                className="block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={status === 'submitting'}
                required
                className="block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
                placeholder="john.doe@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                disabled={status === 'submitting'}
                required
                className="block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm resize-y transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
                placeholder="Tell us how we can help you..."
              ></textarea>
            </div>
            
            {status === 'error' && (
              <p className="text-red-600 text-sm bg-red-50 p-2 rounded">{submitMessage}</p>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className={`inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform hover:scale-105 ${status === 'submitting' ? 'opacity-75 cursor-wait' : ''}`}
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </>
              )}
            </button>
          </form>
          
          {status === 'success' && (
            <p className="mt-6 text-green-700 font-medium text-center border border-green-200 bg-green-50 p-3 rounded-lg animate-fade-in-up">
              {submitMessage}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;