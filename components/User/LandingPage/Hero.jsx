"use client";

import { HeroBg } from "@/utils/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, Cross, Mail, MessageSquare, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function HeroSection() {
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [activeAdmin, setActiveAdmin] = useState(null);
  const [replyContent, setReplyContent] = useState("");

  // Sample data in JSON format
  const admins = [
    {
      id: 1,
      name: "John Doe",
      avatar:
        "https://static.vecteezy.com/system/resources/previews/000/439/863/original/vector-users-icon.jpg",
      role: "Support Manager",
      online: true,
      messages: [
        {
          id: 1,
          content: "Hello! How can I assist you today?",
          timestamp: "2023-05-15T10:30:00",
          sentByAdmin: true,
        },
        {
          id: 2,
          content: "I'm having trouble with my account settings.",
          timestamp: "2023-05-15T10:32:00",
          sentByAdmin: false,
        },
      ],
    },
    {
      id: 2,
      name: "Jane Smith",
      avatar:
        "https://static.vecteezy.com/system/resources/previews/000/439/863/original/vector-users-icon.jpg",
      role: "Billing Specialist",
      online: false,
      messages: [
        {
          id: 1,
          content: "Your recent payment was processed successfully.",
          timestamp: "2023-05-14T14:15:00",
          sentByAdmin: true,
        },
      ],
    },
    {
      id: 3,
      name: "Mike Johnson",
      avatar:
        "https://static.vecteezy.com/system/resources/previews/000/439/863/original/vector-users-icon.jpg",
      role: "Technical Support",
      online: true,
      messages: [
        {
          id: 1,
          content: "Have you tried restarting the application?",
          timestamp: "2023-05-13T09:45:00",
          sentByAdmin: true,
        },
        {
          id: 2,
          content: "Yes, but the issue persists.",
          timestamp: "2023-05-13T09:50:00",
          sentByAdmin: false,
        },
        {
          id: 3,
          content: "Let me escalate this to our engineering team.",
          timestamp: "2023-05-13T09:52:00",
          sentByAdmin: true,
        },
      ],
    },
  ];

  const handleSendReply = () => {
    if (!activeAdmin || !replyContent.trim()) return;

    // In a real app, you would send this to your backend
    const newMessage = {
      id: Date.now(),
      content: replyContent,
      timestamp: new Date().toISOString(),
      sentByAdmin: false,
    };

    // Update the messages for the active admin
    const updatedAdmins = admins.map((admin) => {
      if (admin.id === activeAdmin.id) {
        return {
          ...admin,
          messages: [...admin.messages, newMessage],
        };
      }
      return admin;
    });

    setReplyContent("");
    // In a real app, you would update state with the new messages
    console.log("Message sent:", newMessage);
    console.log("Updated admins:", updatedAdmins);
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="relative py-48 h-fit flex items-center overflow-hidden">
      {/* Background image */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute z-0 w-full h-full"
      >
        <Image
          className="w-full h-full object-cover"
          src={HeroBg}
          alt="Game Bytes Hero Section Background Image"
          fill
          priority
        />
      </motion.div>

      {/* Color overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute z-1 w-full h-full bg-[black]/20"
      ></motion.div>

      {/* Content overlay */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 text-black w-full mx-auto max-w-[1440px]"
      >
        <div className="max-w-2xl grid gap-6 px-4">
          <motion.h1
            className="font-bold leading-tight"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <span className="text-white">START BUYING</span>
            <br />
            <motion.span
              className="text-primary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              ON GAME BYTE
            </motion.span>
          </motion.h1>
          <motion.p
            className="text-lg text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            Reach more customers, manage your products easily, and grow your
            business with powerful tools built for sellers.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              href={"/"}
              className="btn bg-dark-blue text-white px-6 py-3 rounded-lg block w-fit"
            >
              Shop now
            </Link>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="fixed cursor-pointer bottom-10 right-10 z-50 bg-gray-700 p-3 rounded-lg flex gap-2 justify-center items-center"
        onClick={() => setMessageModalOpen(true)}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1.2 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageSquare size={20} className="text-white" />
        <span className="text-white">Message</span>
      </motion.div>

      <AnimatePresence>
        {messageModalOpen && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-[black]/50 z-50 p-2 sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-lg max-w-4xl w-full max-h-[90vh] flex flex-col"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-between items-center mb-4">
                <h5 className="font-semibold text-white text-lg">Messages</h5>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X
                    size="24"
                    className="cursor-pointer text-white"
                    onClick={() => {
                      setMessageModalOpen(false);
                      setActiveAdmin(null);
                      setReplyContent("");
                    }}
                  />
                </motion.div>
              </div>

              <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
                {/* Admin list - hidden on small screens when a chat is open */}
                <motion.div
                  className={`w-full md:w-1/3 p-2 sm:p-4 border-b md:border-r md:border-b-0 border-gray-700 ${
                    activeAdmin ? "hidden md:block" : "block"
                  }`}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                >
                  <ul className="space-y-2 sm:space-y-4">
                    {admins.map((admin, index) => (
                      <motion.li
                        key={admin.id}
                        className={`cursor-pointer p-2 sm:p-3 rounded-lg ${
                          activeAdmin?.id === admin.id
                            ? "bg-gray-700"
                            : "hover:bg-gray-700"
                        }`}
                        onClick={() => setActiveAdmin(admin)}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        whileHover={{ x: 5 }}
                      >
                        <div className="flex items-center">
                          <div className="relative">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-600 flex items-center justify-center text-white">
                              {admin.avatar ? (
                                <img
                                  src={admin.avatar}
                                  alt={admin.name}
                                  className="w-full h-full rounded-full"
                                />
                              ) : (
                                admin.name.charAt(0)
                              )}
                            </div>
                            {admin.online && (
                              <div className="absolute bottom-0 right-0 w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full border-2 border-gray-800"></div>
                            )}
                          </div>
                          <div className="ml-3">
                            <p className="text-white font-medium text-sm sm:text-base">
                              {admin.name}
                            </p>
                            <p className="text-xs text-gray-400">
                              {admin.role}
                            </p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                {/* Messages */}
                <motion.div
                  className={`w-full md:w-2/3 p-2 sm:p-4 flex flex-col ${
                    activeAdmin ? "flex" : "hidden md:flex"
                  }`}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  {activeAdmin ? (
                    <>
                      {/* Back button for mobile */}
                      <motion.button
                        className="md:hidden flex items-center text-gray-400 mb-4"
                        onClick={() => setActiveAdmin(null)}
                        whileHover={{ x: -5 }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 mr-1"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Back to list
                      </motion.button>

                      <div className="mb-4 h-[300px] sm:h-[400px] overflow-y-auto hide-scrollbar">
                        {activeAdmin.messages.map((message, index) => (
                          <motion.div
                            key={message.id}
                            className={`mb-4 ${
                              message.sentByAdmin ? "" : "text-right"
                            }`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                          >
                            <div
                              className={`p-3 rounded-lg inline-block max-w-[85%] sm:max-w-[80%] ${
                                message.sentByAdmin
                                  ? "bg-gray-700"
                                  : "bg-blue-600"
                              }`}
                            >
                              <p className="text-white text-sm sm:text-base">
                                {message.content}
                              </p>
                              <p
                                className={`text-xs mt-1 ${
                                  message.sentByAdmin
                                    ? "text-gray-400"
                                    : "text-blue-200"
                                }`}
                              >
                                {formatTime(message.timestamp)}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      <motion.div
                        className="border-t border-gray-600 pt-4 mt-auto"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.3 }}
                      >
                        <textarea
                          placeholder="Your reply..."
                          rows="2"
                          className="w-full p-3 rounded-lg border border-gray-600 bg-gray-700 text-white text-sm sm:text-base"
                          value={replyContent}
                          onChange={(e) => setReplyContent(e.target.value)}
                        />
                        <motion.button
                          className="mt-3 w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm sm:text-base"
                          onClick={handleSendReply}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Send Reply
                        </motion.button>
                      </motion.div>
                    </>
                  ) : (
                    <motion.div
                      className="h-full flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="text-gray-400">
                        Select an admin to start chatting
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
