import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Truck, Users, Globe } from 'lucide-react';
import { SERVICES, FAQS, TESTIMONIALS } from '../constants';
import { Plane, Pill, HeartPulse } from 'lucide-react';

const Home: React.FC = () => {
  // Helper to get icon component
  const getIcon = (name: string) => {
    switch (name) {
      case 'Plane': return <Plane className="w-10 h-10 text-white" />;
      case 'Pill': return <Pill className="w-10 h-10 text-white" />;
      case 'HeartPulse': return <HeartPulse className="w-10 h-10 text-white" />;
      case 'Truck': return <Truck className="w-10 h-10 text-white" />;
      default: return <Pill className="w-10 h-10 text-white" />;
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-medical-blue text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=2079&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Your Trusted Independent Pharmacy in Shepherds Bush
            </h1>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Personal care, faster service, and expert travel vaccinations – from a local pharmacy that truly cares about your health.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/services" className="px-8 py-4 bg-health-green hover:bg-health-dark text-white rounded-lg font-semibold text-lg transition-all shadow-lg text-center flex items-center justify-center gap-2">
                Book Vaccination <ArrowRight size={20} />
              </Link>
              <Link to="/contact" className="px-8 py-4 bg-white text-medical-blue hover:bg-gray-100 rounded-lg font-semibold text-lg transition-all shadow-lg text-center">
                Order Prescription
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your local health partner – not just another chain.
            </h2>
            <p className="text-lg text-gray-600">
              At Globe Chemist, we combine professional pharmacy services with genuine community care. We’re proud to be a highly rated Independent Pharmacy in Shepherds Bush.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-medical-blue mb-4">
                <Star size={24} fill="#005eb8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">4.8★ Rated Service</h3>
              <p className="text-gray-600">Friendly pharmacists who go the extra mile every time for our community.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-health-green mb-4">
                <Globe size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Full Travel Clinic</h3>
              <p className="text-gray-600">Fast, safe vaccinations for holidays, business travel and Hajj/Umrah.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mb-4">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Multilingual Staff</h3>
              <p className="text-gray-600">We proudly serve Shepherds Bush’s diverse community in multiple languages.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600 mb-4">
                <Truck size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Local Delivery</h3>
              <p className="text-gray-600">Reliable Prescription Delivery to W12 & nearby areas, straight to your door.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="text-health-green font-semibold uppercase tracking-wider text-sm">What we do</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Our Core Services</h2>
            </div>
            <Link to="/services" className="hidden md:flex items-center text-medical-blue font-semibold hover:text-medical-dark transition-colors">
              View All Services <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="group rounded-2xl overflow-hidden border border-gray-200 hover:border-medical-blue transition-colors">
                <div className="bg-medical-blue p-8 flex justify-center items-center group-hover:bg-medical-dark transition-colors h-48">
                  {getIcon(service.iconName)}
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <Link to={service.linkTo} className="inline-flex items-center text-medical-blue font-semibold hover:gap-2 transition-all">
                    {service.linkText} <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
           <div className="mt-8 text-center md:hidden">
            <Link to="/services" className="inline-flex items-center text-medical-blue font-semibold">
              View All Services <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20 bg-medical-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Trusted by Shepherds Bush</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.slice(0, 3).map((testimonial) => (
              <div key={testimonial.id} className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-lg italic mb-6">"{testimonial.text}"</p>
                <div className="font-semibold">
                  {testimonial.name}
                  {testimonial.location && <span className="text-blue-200 font-normal block text-sm">{testimonial.location}</span>}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/testimonials" className="inline-block px-8 py-3 border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-medical-blue transition-colors">
              Read More Reviews
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {FAQS.slice(0, 3).map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Q: {faq.question}</h3>
                <p className="text-gray-600">A: {faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center text-center opacity-70 grayscale hover:grayscale-0 transition-all">
             <div className="flex flex-col items-center gap-2">
                <ShieldCheck size={40} className="text-medical-blue" />
                <span className="font-bold text-gray-800">NHS Registered</span>
             </div>
             <div className="flex flex-col items-center gap-2">
                <Star size={40} className="text-yellow-500" />
                <span className="font-bold text-gray-800">4.8★ Google Rating</span>
             </div>
             <div className="flex flex-col items-center gap-2">
                <Globe size={40} className="text-health-green" />
                <span className="font-bold text-gray-800">Licensed Travel Clinic</span>
             </div>
             <div className="flex flex-col items-center gap-2">
                <div className="bg-gray-800 text-white font-bold p-2 rounded text-xs">GDPR</div>
                <span className="font-bold text-gray-800">100% Confidential</span>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;