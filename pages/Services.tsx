import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Truck, Heart, ArrowRight, Check } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-medical-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-blue-100">Professional healthcare solutions tailored to your needs.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 space-y-12">
        
        {/* Service 1: Travel */}
        <div id="travel" className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-1/3 bg-blue-600 p-10 text-white flex flex-col justify-center items-center text-center">
            <Plane size={64} className="mb-6 opacity-90" />
            <h2 className="text-2xl font-bold">Travel Clinic</h2>
            <p className="mt-2 opacity-80">Shepherds Bush, W12</p>
          </div>
          <div className="md:w-2/3 p-10">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Protect Your Health Before You Fly</h3>
            <p className="text-gray-600 mb-6">
              At Globe Chemist, we operate a fully registered Travel Clinic in Shepherds Bush, offering vaccinations, travel health advice, and documentation for international travel. Whether you are going on a business trip, a family holiday, or Hajj/Umrah, we have you covered.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {['Yellow Fever', 'Typhoid', 'Hepatitis A & B', 'Meningitis ACWY', 'Rabies', 'Malaria Prophylaxis'].map(item => (
                <div key={item} className="flex items-center gap-2">
                  <Check size={18} className="text-health-green" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <Link to="/contact" className="inline-flex items-center px-6 py-3 bg-medical-blue text-white rounded-lg hover:bg-medical-dark transition-colors font-medium">
              Book Vaccination Appointment <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>

        {/* Service 2: Prescription */}
        <div id="prescriptions" className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row-reverse">
          <div className="md:w-1/3 bg-health-green p-10 text-white flex flex-col justify-center items-center text-center">
            <Truck size={64} className="mb-6 opacity-90" />
            <h2 className="text-2xl font-bold">Prescription Delivery</h2>
            <p className="mt-2 opacity-80">London W12 & Surrounding</p>
          </div>
          <div className="md:w-2/3 p-10">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Reliable Prescription Services</h3>
            <p className="text-gray-600 mb-6">
              We offer convenient and reliable prescription collection and delivery in Shepherds Bush and surrounding areas. Skip the queues and let us bring your medication to you.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {['Free Local Delivery', 'Same-day Service (conditions apply)', 'No Waiting in Queues', 'SMS Updates', 'Electronic Prescriptions', 'Medicine Usage Reviews'].map(item => (
                <div key={item} className="flex items-center gap-2">
                  <Check size={18} className="text-medical-blue" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <Link to="/contact" className="inline-flex items-center px-6 py-3 border-2 border-medical-blue text-medical-blue rounded-lg hover:bg-medical-blue hover:text-white transition-colors font-medium">
              Order Your Prescription
            </Link>
          </div>
        </div>

        {/* Service 3: Sexual Health */}
        <div id="sexual-health" className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-1/3 bg-gray-800 p-10 text-white flex flex-col justify-center items-center text-center">
            <Heart size={64} className="mb-6 opacity-90" />
            <h2 className="text-2xl font-bold">Sexual Health</h2>
            <p className="mt-2 opacity-80">Confidential & Private</p>
          </div>
          <div className="md:w-2/3 p-10">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Confidential Advice & Treatment</h3>
            <p className="text-gray-600 mb-6">
              We provide safe, discreet, and professional sexual health advice and treatments including erectile dysfunction services. Our private consultation room ensures your complete privacy.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {['Private Consultation Room', 'Erectile Dysfunction Treatment', 'Emergency Contraception', 'No Judgement', 'Full Confidentiality', 'Same-day Supply (if eligible)'].map(item => (
                <div key={item} className="flex items-center gap-2">
                  <Check size={18} className="text-health-green" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <Link to="/contact" className="inline-flex items-center px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium">
              Speak Privately with Pharmacist
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Services;