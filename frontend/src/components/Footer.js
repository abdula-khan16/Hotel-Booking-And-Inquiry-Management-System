import { FaPhoneAlt, FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';
import { IoMdMail } from "react-icons/io";
import { RiMapPinLine } from "react-icons/ri";
import React from 'react';
export default function Footer() {
  return (
    <footer className="bg-[#0A1628] text-white p-3">
      <div className="container-custom section-spacing">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
          {/* Hotel Info */}
          <div>
            <h3 className="text-2xl font-bold tracking-wide mb-4">LUXESTAY GRAND</h3>
            <p className="text-[#C9A961] text-sm mb-6 font-light">
              An Oasis of Luxury in the Heart of Lahore
            </p>
            <p className="text-sm text-gray-300 leading-relaxed">
              Experience world-class hospitality where Mughal heritage meets contemporary luxury.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <RiMapPinLine className="w-5 h-5 text-[#C9A961] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-300 leading-relaxed">
                  Mall Road, Lahore Cantt<br />
                  Lahore, Punjab 54000<br />
                  Pakistan
                </span>
              </div>
              <div className="flex items-center gap-3">
                <FaPhoneAlt className="w-5 h-5 text-[#C9A961] flex-shrink-0" />
                <a 
                  href="tel:+92423587654" 
                  className="text-sm text-gray-300 hover:text-[#C9A961] transition-colors"
                >
                  +92 42 3587654
                </a>
              </div>
              <div className="flex items-center gap-3">
                <IoMdMail className="w-5 h-5 text-[#C9A961] flex-shrink-0" />
                <a 
                  href="mailto:info@luxestaygrand.com" 
                  className="text-sm text-gray-300 hover:text-[#C9A961] transition-colors"
                >
                  info@luxestaygrand.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="/about" className="text-sm text-gray-300 hover:text-[#C9A961] transition-colors inline-block">
                  About Us
                </a>
              </li>
              <li>
                <a href="/rooms" className="text-sm text-gray-300 hover:text-[#C9A961] transition-colors inline-block">
                  Rooms
                </a>
              </li>
              <li>
                <a href="/dining" className="text-sm text-gray-300 hover:text-[#C9A961] transition-colors inline-block">
                  Dining
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-300 hover:text-[#C9A961] transition-colors inline-block">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Stay Connected</h4>
            <div className="flex gap-3 mb-8">
              <a 
                href="#" 
                className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#C9A961] transition-all hover:-translate-y-1 shadow-lg"
              >
                <FaFacebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#C9A961] transition-all hover:-translate-y-1 shadow-lg"
              >
                <FaInstagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#C9A961] transition-all hover:-translate-y-1 shadow-lg"
              >
                <FaTwitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#C9A961] transition-all hover:-translate-y-1 shadow-lg"
              >
                <FaLinkedin className="w-5 h-5" />
              </a>
            </div>
            <div>
              <h5 className="text-sm font-medium mb-4">Newsletter</h5>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-[#C9A961] focus:bg-white/10 transition-all"
                />
                <button className="px-5 py-3 bg-[#C9A961] text-white rounded-xl hover:bg-[#B89951] transition-all text-sm font-medium shadow-lg whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <p className="text-center text-sm text-gray-400">
            &copy; 2025 LuxeStay Grand Lahore. All rights reserved. | 
            <a href="#" className="hover:text-[#C9A961] transition-colors ml-1">Privacy Policy</a> | 
            <a href="#" className="hover:text-[#C9A961] transition-colors ml-1">Terms & Conditions</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
