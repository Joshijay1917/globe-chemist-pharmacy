import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <span className="text-2xl font-bold text-white mb-4 block">Globe<span className="text-health-green">Chemist</span></span>
            <p className="text-sm text-gray-400 mb-6">
              Your trusted independent pharmacy in Shepherds Bush. Personal care, expert advice, and community focused service.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-health-green transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-health-green transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-health-green transition-colors">Travel Clinic</Link></li>
              <li><Link to="/services" className="hover:text-health-green transition-colors">Prescriptions</Link></li>
              <li><Link to="/testimonials" className="hover:text-health-green transition-colors">Testimonials</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-health-green shrink-0 mt-1" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-health-green shrink-0" />
                <span>{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-health-green shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Opening Hours</h3>
            <div className="space-y-2 text-sm">
              <p className="flex justify-between"><span>Mon - Fri:</span> <span>9:00 AM - 7:00 PM</span></p>
              <p className="flex justify-between"><span>Saturday:</span> <span>9:00 AM - 5:00 PM</span></p>
              <p className="flex justify-between text-gray-500"><span>Sunday:</span> <span>Closed</span></p>
            </div>
            <div className="mt-6">
               <span className="inline-block px-3 py-1 border border-health-green text-health-green text-xs rounded-full">NHS Registered</span>
            </div>
          </div>

        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Globe Chemist Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;