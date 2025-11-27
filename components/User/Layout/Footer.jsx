"use client";

import React from "react";
import {
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Linkedin,
  ArrowRight,
  ArrowLeft,
  Check,
  Cross,
  Mail,
  MessageSquare,
  X,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BASE_API_URL } from "@/utils/static";
import { getTokens } from "@/utils/cookies";

export default function Footer() {
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [messageSent, setMessageSent] = useState(false);
  const [message, setMessage] = useState({
    content: "",
  });

  async function sendMessage(e) {
    e.preventDefault();
    try {
      setMessageSent(true);

      const res = await fetch(BASE_API_URL + "api/user/message/send/", {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + getTokens().access_token,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ content: message.content })
      })

      const data = await res.json()

      if (res.ok) {
        setMessageSent(true)
      } else {
        showMessage("error", "something went wrong")
      }
    } catch (error) {
      showMessage("error", "something went wrong")

    }
  }
  return (
    <motion.footer
      className="bg-[#303030] text-white py-12 px-4 font-thin"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="max-w-[1920px] mx-auto px-4">
        {/* Main footer content - 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Left Column - About */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h4 className="font-semibold">About GameByte</h4>
            <p className="">
              GameByte is a digital gaming media company that focuses on news,
              reviews, and entertainment related to video games.
            </p>
            <div className="pt-2">
              <h4 className="mb-3 font-bold">Follow Us</h4>
              <div className="flex space-x-4">
                {[
                  { Icon: Facebook, url: "https://www.facebook.com/" },
                  { Icon: Instagram, url: "https://www.instagram.com/" },
                  { Icon: Youtube, url: "https://www.youtube.com/" },
                  { Icon: Twitter, url: "https://twitter.com/" },
                  { Icon: Linkedin, url: "https://www.linkedin.com/" }
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                    whileHover={{ y: -3, scale: 1.1 }}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 10,
                    }}
                  >
                    <social.Icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Middle Column - Customer Support */}
          <div className="mx-auto">
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h4 className="text-lg font-semibold">Customer Support</h4>
              <ul className="space-y-2">
                <motion.li whileHover={{ x: 5 }}>
                  <Link
                    href="/order-tracking"
                    className="hover:text-white transition-colors"
                  >
                    Track Your Order
                  </Link>
                </motion.li>
                <motion.li whileHover={{ x: 5 }}>
                  <Link
                    href="/order-history"
                    className="hover:text-white transition-colors"
                  >
                    Order History
                  </Link>
                </motion.li>
                <motion.li whileHover={{ x: 5 }}>
                  <button
                    onClick={() => setMessageModalOpen(true)}
                    className="hover:text-white transition-colors"
                  >
                    Help Center
                  </button>
                </motion.li>
              </ul>
              <div className="pt-2">
                <h4 className="mb-2 font-bold">Contact Us</h4>
                <ul className="space-y-1">
                  <li><a
                    href="mailto:romer@aidistribution.com"
                    className="hover:underline"
                  >
                    romer@aidistribution.com
                  </a></li>
                  <li>
                    <a href="tel:+13157670368" className="hover:underline">
                      +1 (315) 767-0368
                    </a>
                  </li>
                  <li>Office Hours: Mon-Fri, 9am-5pm EST</li>
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Right Column - AI Platform */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold">AI Distribution Platform</h4>
            <p className="">
              Enhance product reach with AI driven listing and marketing
              solutions.
            </p>
            <motion.button
              onClick={() => {
                window.location.href = "https://theaidistribution.com"
              }}
              className="flex items-center font-bold bg-[#374151] hover:bg-[#4b5563] text-white px-4 py-2 rounded transition-colors"
              whileHover={{ x: 5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Visit Platform
              <ArrowRight size={16} className="ml-2" />
            </motion.button>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          className="border-t border-gray-700 my-6"
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        ></motion.div>

        {/* Bottom row */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="mb-4 md:mb-0">© 2025 GameByte. All rights reserved.</p>
          <motion.div whileHover={{ x: 5 }}>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms and Conditions
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* <div className="fixed cursor-pointer bottom-10 right-10 z-50 bg-gray-700 p-3 rounded-lg flex gap-2 justify-center items-center" onClick={() => setMessageModalOpen(true)}><MessageSquare size={20} /> Message</div> */}
      {messageModalOpen && (
        <div className="fixed inset-0 px-5 bg-[black]/60 z-50 flex items-center justify-center ">
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg max-w-md w-full">
            {messageSent ? (
              <div className="flex flex-col gap-5 items-center justify-center">
                <Check className="bg-primary p-3 rounded-full" size={45} />
                <p className="text-center">
                  Message received! Our team will contact you soon.
                </p>
                <button
                  className="btn-secondary !p-2 flex gap-2 justify-center items-center"
                  onClick={() => {
                    setMessageSent(false);
                    setMessageModalOpen(false);
                  }}
                >
                  <ArrowLeft /> Back to Home
                </button>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-7">
                  <h5 className="font-semibold text-center">
                    Send us a message
                  </h5>
                  <X
                    size={20}
                    className="cursor-pointer"
                    onClick={() => setMessageModalOpen(false)}
                  />
                </div>
                <form onSubmit={sendMessage} className="grid gap-4">
                  {/* <label>
                    <p className="!text-sm mb-2">Your name</p>
                    <input
                      type="text"
                      className="p-3 rounded-lg border border-primary w-full"
                    />
                  </label>
                  <label>
                    <p className="!text-sm mb-2">Your email</p>
                    <input
                      type="text"
                      className="p-3 rounded-lg border border-primary w-full"
                    />
                  </label> */}
                  <label>
                    <p className="!text-sm mb-2">Your message</p>
                    <textarea
                      type="text"
                      placeholder="Tell us about your needs..."
                      rows={6}
                      onChange={(e) => {
                        setMessage((prev) => ({
                          ...prev,  // Spread the previous state to keep other properties
                          content: e.target.value,  // Update the 'content' property
                        }));
                      }}
                      className="p-3 rounded-lg border placeholder:text-xs border-primary w-full"
                    />
                  </label>
                  <button onClick={sendMessage} className="btn !w-full">
                    Submit message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </motion.footer>
  );
}
