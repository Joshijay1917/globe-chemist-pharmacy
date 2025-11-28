import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-medical-blue text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">What Our Customers Say</h1>
        <p className="text-xl opacity-90">Real reviews from the Shepherds Bush community</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 break-inside-avoid hover:shadow-md transition-shadow">
              <Quote className="text-blue-100 mb-4 h-10 w-10" />
              <p className="text-gray-600 italic mb-6 leading-relaxed">"{t.text}"</p>
              
              <div className="flex items-center justify-between border-t pt-4 border-gray-100">
                <div>
                  <h4 className="font-bold text-gray-900">{t.name}</h4>
                  {t.location && <span className="text-xs text-gray-500 uppercase tracking-wide">{t.location}</span>}
                </div>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center bg-white p-12 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Have you visited us recently?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">We value your feedback. It helps us improve our services and helps your neighbors find a pharmacy they can trust.</p>
          <button className="px-8 py-3 bg-medical-blue text-white rounded-lg font-semibold hover:bg-medical-dark transition-colors">
            Leave a Review on Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;