import React from 'react';
import { CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    "Independent, not corporate",
    "Pharmacies built on relationships, not queues",
    "Culturally sensitive & multilingual service",
    "Travel clinic expertise",
    "Reliable local delivery"
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-medical-light py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-medical-blue mb-4">About Globe Chemist</h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Serving the Shepherds Bush community with heart, expertise, and dedication.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">More Than Just a Pharmacy</h2>
            <div className="prose text-gray-600 leading-relaxed space-y-4">
              <p>
                Globe Chemist is a community-focused Independent Pharmacy in Shepherds Bush, built on trust, care, and accessibility. We have proudly served our local community for years, helping families, students, professionals, and travelers stay healthy and informed.
              </p>
              <p>
                Unlike large chains, we take the time to know your name and understand your unique health needs. We believe healthcare should be personal, not transactional.
              </p>
              
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-health-green my-8">
                <h3 className="text-lg font-bold text-health-dark mb-2">Our Mission</h3>
                <p className="italic text-gray-700">
                  To provide accessible, personalised healthcare with honesty, care, and community spirit — improving health outcomes for every person who walks through our door.
                </p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1576602976047-174e57a47881?q=80&w=2069&auto=format&fit=crop" 
              alt="Pharmacist consulting patient" 
              className="rounded-2xl shadow-xl w-full object-cover h-[500px]"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-lg max-w-xs hidden md:block">
              <p className="font-bold text-medical-blue text-lg">"The staff are incredibly friendly and always go out of their way to help."</p>
              <p className="text-gray-500 mt-2 text-sm">- Ali R, Local Resident</p>
            </div>
          </div>
        </div>

        {/* Why Choose Us List */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold text-center mb-12">Why Shepherds Bush Chooses Us</h2>
          <div className="grid md:grid-cols-3 gap-6">
             {features.map((feature, idx) => (
               <div key={idx} className="flex items-start gap-4 p-4 border rounded-lg hover:border-health-green transition-colors bg-white shadow-sm">
                 <CheckCircle className="text-health-green shrink-0" />
                 <span className="font-medium text-gray-800">{feature}</span>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;