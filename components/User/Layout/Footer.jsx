import React from 'react';
import { 
  Facebook, 
  Instagram, 
  Youtube, 
  Twitter, 
  Linkedin, 
  ArrowRight 
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#303030] py-12 px-4">
      <div className="max-w-[1440px] mx-auto px-4">
        {/* Main footer content - 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Left Column - About */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">About GameByte</h3>
            <p className="text-gray-400">
              GameByte is a digital gaming media company that focuses on news, reviews, 
              and entertainment related to video games. It produces engaging content for 
              a wide gaming audience, including game guides, opinion pieces, and trending news.
            </p>
            <div className="pt-2">
              <h4 className="text-white mb-3">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Youtube size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>
          
          {/* Middle Column - Customer Support */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Customer Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Track Your Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Order History</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
            </ul>
            <div className="pt-2">
              <h4 className="text-white mb-2">Contact Us</h4>
              <ul className="space-y-1 text-gray-400">
                <li>support@gamebyte.com</li>
                <li>+1 (555) 123-4567</li>
                <li>Office Hours: Mon-Thu 9AM-6PM</li>
              </ul>
            </div>
          </div>
          
          {/* Right Column - AI Platform */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">AI Distribution Platform</h3>
            <p className="text-gray-400">
              Enhance product reach with AI driven listing and marketing solutions.
            </p>
            <button className="flex items-center bg-[#374151] hover:bg-[#4b5563] text-white px-4 py-2 rounded transition-colors">
              Visit Platform
              <ArrowRight size={16} className="ml-2" />
            </button>
          </div>
        </div>
        
        {/* Divider */}
        <div className="border-t border-gray-700 my-6"></div>
        
        {/* Bottom row */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 mb-4 md:mb-0">
            © 2025 GameByte. All rights reserved.
          </p>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">
            Terms and Conditions
          </a>
        </div>
      </div>
    </footer>
  );
}