'use client'

import React from 'react';
import { 
  Facebook, 
  Instagram, 
  Youtube, 
  Twitter, 
  Linkedin, 
  ArrowRight ,
  ArrowLeft, Check, Cross, Mail, MessageSquare, X
} from 'lucide-react';
import { useState } from "react";
import Link from 'next/link';


export default function Footer() {
   const [messageModalOpen, setMessageModalOpen] = useState(false);
    const [messageSent, setMessageSent] = useState(false);
    const [message, setMessage] = useState({
      name: '',
      email: '',
      content: ''
    });
  
    async function sendMessage(e) {
      e.preventDefault();
      setMessageSent(true);
      setMessage({
        name: '',
        email: '',
        content: ''
      });
    }
  return (
    <footer className="bg-[#303030] text-white py-12 px-4 font-thin">
      <div className="max-w-[1440px] mx-auto px-4">
        {/* Main footer content - 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Left Column - About */}
          <div className="space-y-4">
            <h4 className="font-semibold ">About GameByte</h4>
            <p className="">
              GameByte is a digital gaming media company that focuses on news, reviews, 
              and entertainment related to video games. It produces engaging content for 
              a wide gaming audience, including game guides, opinion pieces, and trending news.
            </p>
            <div className="pt-2">
              <h4 className=" mb-3 font-bold">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className=" hover:text-white transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className=" hover:text-white transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className=" hover:text-white transition-colors">
                  <Youtube size={20} />
                </a>
                <a href="#" className=" hover:text-white transition-colors">
                  <Twitter size={20} />
                </a>
                <a href="#" className=" hover:text-white transition-colors">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>
          
          {/* Middle Column - Customer Support */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Customer Support</h4>
            <ul className="space-y-2 ">
              <li><Link href="/order-tracking" className="hover:text-white transition-colors">Track Your Order</Link></li>
              <li><Link href="/order-history" className="hover:text-white transition-colors">Order History</Link></li>
              <li><button onClick={()=> setMessageModalOpen(true)} className="hover:text-white transition-colors">Help Center</button></li>
            </ul>
            <div className="pt-2">
              <h4 className="mb-2 font-bold">Contact Us</h4>
              <ul className="space-y-1 ">
                <li>support@gamebyte.com</li>
                <li>+1 (555) 123-4567</li>
                <li>Office Hours: Mon-Thu 9AM-6PM</li>
              </ul>
            </div>
          </div>
          
          {/* Right Column - AI Platform */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">AI Distribution Platform</h4>
            <p className="">
              Enhance product reach with AI driven listing and marketing solutions.
            </p>
            <button className="flex items-center font-bold bg-[#374151] hover:bg-[#4b5563] text-white px-4 py-2 rounded transition-colors">
              Visit Platform
              <ArrowRight size={16} className="ml-2" />
            </button>
          </div>
        </div>
        
        {/* Divider */}
        <div className="border-t border-gray-700 my-6"></div>
        
        {/* Bottom row */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className=" mb-4 md:mb-0">
            © 2025 GameByte. All rights reserved.
          </p>
          <Link href="/terms" className=" hover:text-white transition-colors">
            Terms and Conditions
          </Link>
        </div>
      </div>

      {/* <div className="fixed cursor-pointer bottom-10 right-10 z-50 bg-gray-700 p-3 rounded-lg flex gap-2 justify-center items-center" onClick={() => setMessageModalOpen(true)}><MessageSquare size={20} /> Message</div> */}
      {messageModalOpen && (
        <div className="fixed inset-0 px-5 bg-[black]/60 z-50 flex items-center justify-center ">
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg max-w-md w-full">
            {messageSent ? (
              <div className="flex flex-col gap-5 items-center justify-center">
                <Check className="bg-primary p-3 rounded-full" size={45} />
                <p className="text-center">Message received! Our team will contact you soon.</p>
                <button className="btn-secondary !p-2 flex gap-2 justify-center items-center" onClick={() => {
                  setMessageSent(false);
                  setMessageModalOpen(false);
                }}><ArrowLeft /> Back to Home</button>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-7">
                  <h5 className="font-semibold text-center">Send us a message</h5>
                  <X size={20} className="cursor-pointer" onClick={() => setMessageModalOpen(false)} />
                </div>
                <form onSubmit={sendMessage} className="grid gap-4">
                  <label>
                    <p className="!text-sm mb-2">Your name</p>
                    <input type="text" className="p-3 rounded-lg border border-primary w-full" />
                  </label>
                  <label>
                    <p className="!text-sm mb-2">Your email</p>
                    <input type="text" className="p-3 rounded-lg border border-primary w-full" />
                  </label>
                  <label>
                    <p className="!text-sm mb-2">Your message</p>
                    <textarea type="text" placeholder="Tell us about your needs..." rows={6} className="p-3 rounded-lg border placeholder:text-xs border-primary w-full" />
                  </label>
                  <button onClick={sendMessage} className="btn !w-full">Submit message</button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}