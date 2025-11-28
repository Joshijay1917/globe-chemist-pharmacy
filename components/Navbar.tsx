import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const isActive = (path: string) => location.pathname === path ? 'text-medical-blue font-bold' : 'text-gray-600 hover:text-medical-blue';

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top Bar */}
      <div className="bg-medical-blue text-white py-2 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1"><Phone size={14} /> {CONTACT_INFO.phone}</span>
            <span className="hidden sm:flex items-center gap-1"><MapPin size={14} /> Shepherds Bush, W12</span>
          </div>
          <div className="flex items-center gap-2">
            <span>NHS Registered Pharmacy</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center" onClick={closeMenu}>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-medical-blue leading-none">Globe<span className="text-health-green">Chemist</span></span>
              <span className="text-[10px] text-gray-500 tracking-wider uppercase">Independent Pharmacy</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden md:flex space-x-8 items-center">
            <Link to="/" className={`${isActive('/')} transition-colors`}>Home</Link>
            <Link to="/about" className={`${isActive('/about')} transition-colors`}>About Us</Link>
            <Link to="/services" className={`${isActive('/services')} transition-colors`}>Services</Link>
            <Link to="/testimonials" className={`${isActive('/testimonials')} transition-colors`}>Testimonials</Link>
            <Link to="/contact" className={`${isActive('/contact')} transition-colors`}>Contact</Link>
            
            <Link to="/contact" className="bg-medical-blue text-white px-5 py-2.5 rounded-full font-medium hover:bg-medical-dark transition-all shadow-md transform hover:-translate-y-0.5">
              Book Appointment
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-700 focus:outline-none" onClick={toggleMenu}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <Link to="/" className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-medical-blue hover:bg-gray-50 rounded-md" onClick={closeMenu}>Home</Link>
            <Link to="/about" className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-medical-blue hover:bg-gray-50 rounded-md" onClick={closeMenu}>About Us</Link>
            <Link to="/services" className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-medical-blue hover:bg-gray-50 rounded-md" onClick={closeMenu}>Services</Link>
            <Link to="/testimonials" className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-medical-blue hover:bg-gray-50 rounded-md" onClick={closeMenu}>Testimonials</Link>
            <Link to="/contact" className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-medical-blue hover:bg-gray-50 rounded-md" onClick={closeMenu}>Contact</Link>
            <div className="pt-4">
              <Link to="/contact" className="block w-full text-center bg-medical-blue text-white px-5 py-3 rounded-lg font-medium hover:bg-medical-dark" onClick={closeMenu}>
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;