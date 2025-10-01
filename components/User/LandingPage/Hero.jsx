"use client";

import { HeroBg } from "@/utils/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, Cross, Mail, MessageSquare, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Chatbot from "../Reuseable/Chatbot";
import { useUserNotification } from "@/context/UserNotificationContext";
import { getUserData } from "@/utils/cookies";

// Skeleton Loading Component
const HeroSkeleton = () => {
  return (
    <div className="relative py-44 h-fit flex items-center overflow-hidden bg-gray-900">
      {/* Background skeleton - subtle animation */}
      <div className="absolute z-0 w-full h-full bg-gray-800">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-700/20 to-transparent animate-shimmer"></div>
      </div>

      {/* Color overlay */}
      <div className="absolute z-1 w-full h-full bg-[black]/40"></div>

      {/* Content skeleton */}
      <div className="relative z-10 w-full mx-auto max-w-[1920px]">
        <div className="max-w-2xl grid gap-6 px-4">
          {/* Title skeleton */}
          <div className="space-y-3">
            <div className="h-12 bg-gray-700/60 rounded-lg w-3/4 animate-pulse"></div>
            <div className="h-12 bg-gray-600/60 rounded-lg w-2/3 animate-pulse"></div>
          </div>

          {/* Description skeleton */}
          <div className="space-y-2">
            <div className="h-6 bg-gray-700/50 rounded w-full animate-pulse"></div>
            <div className="h-6 bg-gray-700/50 rounded w-5/6 animate-pulse"></div>
          </div>

          {/* Button skeleton */}
          <div className="h-12 bg-gray-600/60 rounded-lg w-32 animate-pulse"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 3s infinite;
        }
      `}</style>
    </div>
  );
};

export default function HeroSection() {
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [activeAdmin, setActiveAdmin] = useState(null);
  const [replyContent, setReplyContent] = useState("");

  const [isAdmin, setIsAdmin] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const { promotionData, setPromotionData, updatePromotion, promotionLoading } = useUserNotification()
  const [previewImage, setPreviewImage] = useState(null)

  useEffect(() => {
    const data = getUserData();
    setIsAdmin(data?.role == 'admin');
  }, []);

  const handleSave = () => {
    // Save content to backend or state management
    updatePromotion()
    setIsEditing(false);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPromotionData({ ...promotionData, hero_image_1: file });
        setPreviewImage(e.target.result)
      };
      reader.readAsDataURL(file);
    }
  };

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

  if (promotionLoading) {
    return <HeroSkeleton />;
  }

  return (
    <div className="relative py-44 h-fit flex items-center overflow-hidden">
      {/* Background image */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute z-0 w-full h-full"
      >
        <img
          className="w-full h-full object-cover"
          src={previewImage || promotionData.hero_image_1 || "/landing-page/hero-bg.jpg"}
          alt="Game Bytes Hero Section Background Image"
          fill
          priority
        />
      </motion.div>

      {isAdmin && (
        <motion.button
          className="absolute bottom-4 right-4 z-20 bg-primary text-white p-2 rounded-full shadow-lg hover:bg-opacity-90 transition-colors"
          onClick={() => setIsEditing(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Edit content"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </motion.button>
      )}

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
        className="relative z-10 text-black w-full mx-auto max-w-[1920px]"
      >
        <div className="max-w-2xl grid gap-6 px-4">
          <motion.h1
            className="font-bold leading-tight"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <span className="text-white">{promotionData.first_title || "START BUYING"}</span>
            <br />
            <motion.span
              className="text-primary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {promotionData.second_title || "ON GAME BYTE"}
            </motion.span>
          </motion.h1>
          <motion.p
            className="text-lg text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            {promotionData.description || `Reach more customers, manage your products easily, and grow your
            business with powerful tools built for sellers.`}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <a
              href={promotionData.product_link || "/"}
              className="btn bg-dark-blue text-white px-6 py-3 rounded-lg block w-fit"
            >
              Shop now
            </a>
          </motion.div>
        </div>
      </motion.div>
      <Chatbot />

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-[black]/50 admin flex items-center justify-center z-50 p-4">
          <motion.div
            className="bg-[black] p-6 rounded-lg w-full max-w-md"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h2 className="text-xl font-bold mb-4">Edit Hero Content</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">First Title</label>
                <input
                  type="text"
                  value={promotionData.first_title}
                  onChange={(e) => setPromotionData({ ...promotionData, first_title: e.target.value })}
                  className="w-full p-2 border rounded"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Second Title</label>
                <input
                  type="text"
                  value={promotionData.second_title}
                  onChange={(e) => setPromotionData({ ...promotionData, second_title: e.target.value })}
                  className="w-full p-2 border rounded"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={promotionData.description}
                  onChange={(e) => setPromotionData({ ...promotionData, description: e.target.value })}
                  className="w-full p-2 border rounded"
                  rows="3"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Product Link</label>
                <input
                  type="text"
                  value={promotionData.product_link}
                  onChange={(e) => setPromotionData({ ...promotionData, product_link: e.target.value })}
                  className="w-full p-2 border rounded"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Background Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full p-2 border rounded"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-primary text-white rounded hover:bg-opacity-90"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}