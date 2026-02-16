import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { hotelInfo } from '../mock';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">GC</span>
              </div>
              <span className="text-white font-bold text-lg">{hotelInfo.name}</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Your premium business stay in the heart of Navi Mumbai. Experience comfort, convenience, and exceptional service.
            </p>
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-yellow-500 font-bold text-lg">₹{hotelInfo.priceFrom}</span>
              <span className="text-gray-400">/ night</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm hover:text-blue-400 transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm hover:text-blue-400 transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/rooms" className="text-sm hover:text-blue-400 transition-colors duration-200">
                  Rooms
                </Link>
              </li>
              <li>
                <Link to="/amenities" className="text-sm hover:text-blue-400 transition-colors duration-200">
                  Amenities
                </Link>
              </li>
              <li>
                <Link to="/restaurant" className="text-sm hover:text-blue-400 transition-colors duration-200">
                  Restaurant
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-sm hover:text-blue-400 transition-colors duration-200">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm hover:text-blue-400 transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm">{hotelInfo.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <a href={`tel:${hotelInfo.phone}`} className="text-sm hover:text-blue-400 transition-colors duration-200">
                  {hotelInfo.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <a href={`mailto:${hotelInfo.email}`} className="text-sm hover:text-blue-400 transition-colors duration-200">
                  {hotelInfo.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Check-in/out Times */}
          <div>
            <h3 className="text-white font-semibold mb-4">Hotel Timings</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <div>
                  <div className="text-sm font-medium text-white">Check-in</div>
                  <div className="text-sm text-gray-400">{hotelInfo.checkIn}</div>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <div>
                  <div className="text-sm font-medium text-white">Check-out</div>
                  <div className="text-sm text-gray-400">{hotelInfo.checkOut}</div>
                </div>
              </li>
              <li className="pt-2">
                <Link to="/booking">
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
                    Book Your Stay
                  </button>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © {currentYear} {hotelInfo.name}. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <Link to="/privacy" className="text-sm text-gray-400 hover:text-blue-400 transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-sm text-gray-400 hover:text-blue-400 transition-colors duration-200">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
