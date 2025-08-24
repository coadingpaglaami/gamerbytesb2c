"use client";


import React from "react";

import { motion } from "framer-motion";
import { FiEdit } from "react-icons/fi";

export default function ProfilePage() {
  
// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 30,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
      duration: 0.6
    }
  }
};

const photoVariants = {
  hidden: { 
    opacity: 0, 
    scale: 0.8,
    rotate: -10
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 12,
      duration: 0.8
    }
  }
};

const buttonVariants = {
  hover: { 
    scale: 1.05,
    transition: { type: "spring", stiffness: 400, damping: 10 }
  },
  tap: { scale: 0.95 }
};

const iconVariants = {
  hover: { 
    rotate: 15,
    scale: 1.2,
    transition: { type: "spring", stiffness: 300, damping: 10 }
  }
};
  return (
    <div className="p-4 md:p-6 text-gray-100">
      {/* Header */}
      <motion.h2 
        className="text-2xl md:text-3xl font-bold mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        My Profile
      </motion.h2>

      <motion.div 
        className="flex flex-col lg:flex-row gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Left Section - Profile Photo */}
        <motion.div 
          className="border border-ash rounded-lg p-4 h-fit flex flex-col items-center w-full lg:w-1/3"
          variants={cardVariants}
          whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
        >
          <h3 className="text-lg font-semibold mb-4 self-start">Profile Photo</h3>
          <motion.div className="relative mb-4" variants={photoVariants}>
            <motion.div 
              className="w-40 h-40 rounded-full bg-gray-700 flex items-center justify-center overflow-hidden"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              {/* Replace with your image */}
              <span className="text-gray-400">Photo</span>
            </motion.div>
          </motion.div>
          <motion.button 
            className="text-primary hover:text-primary-dark cursor-pointer"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            Change Photo
          </motion.button>
        </motion.div>

        {/* Right Section - Profile Info Cards */}
        <div className="w-full lg:w-2/3 space-y-6">
          {/* Profile Information Card */}
          <motion.div 
            className="border border-ash rounded-lg p-4"
            variants={cardVariants}
            whileHover={{ 
              scale: 1.02, 
              boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
              transition: { duration: 0.3 }
            }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Profile Information</h3>
              <motion.div variants={iconVariants} whileHover="hover">
                <FiEdit className="cursor-pointer" />
              </motion.div>
            </div>
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.5 }}
              >
                <p className="text-sm text-gray-400">Full Name</p>
                <p className="font-medium">John Doe</p>
              </motion.div>
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.5 }}
              >
                <p className="text-sm text-gray-400">Date of Birth</p>
                <p className="font-medium">January 1, 1990</p>
              </motion.div>
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.5 }}
              >
                <p className="text-sm text-gray-400">Gender</p>
                <p className="font-medium">Male</p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Contact Info Card */}
          <motion.div 
            className="border border-ash rounded-lg p-4"
            variants={cardVariants}
            whileHover={{ 
              scale: 1.02, 
              boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
              transition: { duration: 0.3 }
            }}
          >
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.3, duration: 0.5 }}
              >
                <p className="text-sm text-gray-400">Phone Number</p>
                <p className="font-medium">+1 (555) 123-4567</p>
              </motion.div>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.5 }}
              >
                <p className="text-sm text-gray-400">Email Address</p>
                <p className="font-medium">john.doe@example.com</p>
              </motion.div>
              <motion.div 
                className="pt-2"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.5 }}
              >
                <motion.button 
                  className="text-primary hover:text-primary-dark cursor-pointer text-sm"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  + Add WhatsApp/Another Number
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Address Card */}
          <motion.div 
            className="border border-ash rounded-lg p-4"
            variants={cardVariants}
            whileHover={{ 
              scale: 1.02, 
              boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
              transition: { duration: 0.3 }
            }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Address</h3>
              <motion.div variants={iconVariants} whileHover="hover">
                <FiEdit className="cursor-pointer" />
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.6 }}
            >
              <p className="font-medium">123 Streetname</p>
              <p className="font-medium">New Orleans</p>
              <p className="font-medium">LA 70115</p>
            </motion.div>
          </motion.div>

          {/* Emergency Contact Card */}
          <motion.div 
            className="border border-ash rounded-lg p-4"
            variants={cardVariants}
            whileHover={{ 
              scale: 1.02, 
              boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
              transition: { duration: 0.3 }
            }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Emergency Contact</h3>
              <motion.div variants={iconVariants} whileHover="hover">
                <FiEdit className="cursor-pointer" />
              </motion.div>
            </div>
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.7, duration: 0.6 }}
            >
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.8, duration: 0.5 }}
              >
                <p className="text-sm text-gray-400">Contact Name</p>
                <p className="font-medium">Jane Smith</p>
              </motion.div>
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.9, duration: 0.5 }}
              >
                <p className="text-sm text-gray-400">Relationship</p>
                <p className="font-medium">Spouse</p>
              </motion.div>
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 2.0, duration: 0.5 }}
              >
                <p className="text-sm text-gray-400">Phone Number</p>
                <p className="font-medium">+1 (555) 987-6543</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}