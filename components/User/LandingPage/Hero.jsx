'use client'

import { HeroBg } from "@/utils/image";
import { ArrowLeft, Check, Cross, Mail, MessageSquare, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function HeroSection() {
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
    <div className="relative py-48 h-fit flex items-center">
      {/* Background image */}
      <Image
        className="absolute z-0 w-full h-full object-cover"
        src={HeroBg}
        alt="Game Bytes Hero Section Background Image"
        fill
        priority
      />

      {/* Color overlay */}
      <div className="absolute z-1 w-full h-full bg-[black]/20"></div>
      {/* Adjust the /70 value (70% opacity) to your preference */}

      {/* Content overlay */}
      <div className="relative z-10 text-black w-full mx-auto max-w-[1440px] "> {/* Changed text to black for better contrast */}
        <div className="max-w-2xl grid gap-6 px-4">
          <h1 className="font-bold leading-tight">
            <span className="text-white">START BUYING</span><br />
            <span className="text-primary">ON GAME BYTE</span>
          </h1>
          <p className="text-lg text-white"> {/* Changed text to black */}
            Reach more customers, manage your products easily, and grow your business with powerful tools built for sellers.
          </p>
          <button className="btn bg-dark-blue text-white px-6 py-3 rounded-lg">
            Shop now
          </button>
        </div>
      </div>
      <div className="fixed cursor-pointer bottom-10 right-10 z-50 bg-gray-700 p-3 rounded-lg flex gap-2 justify-center items-center" onClick={() => setMessageModalOpen(true)}><MessageSquare size={20} /> Message</div>
      {messageModalOpen && (
        <div className="fixed inset-0 px-5 bg-[black]/60 z-50 flex items-center justify-center ">
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg max-w-md w-full">
            {messageSent ? (
              <div className="flex flex-col gap-5 items-center justify-center">
                <Check className="bg-primary p-3 rounded-full" size={45}/>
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
    </div>
  );
}