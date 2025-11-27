"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiEdit, FiSave, FiX } from "react-icons/fi";
import { BASE_API_URL } from "@/utils/static";
import { getTokens } from "@/utils/cookies";
import { useUserNotification } from "@/context/UserNotificationContext";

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

export default function ProfilePage() {
  const [profileData, setProfileData] = useState({
    user: 35,
    profile_image: null,
    full_name: "",
    gender: "unspecified",
    date_of_birth: null,
    country: "",
    phone_number: "",
    contact_email: "",
    address: "",
    emergency_contact_name: "",
    emergency_contact_phone: "",
    emergency_contact_relationship: "",
    created_at: "2025-09-15T15:48:54.554236-05:00",
    updated_at: "2025-09-15T15:48:54.554451-05:00"
  });

  const {showMessage} = useUserNotification()

  const [isEditing, setIsEditing] = useState({
    profile: false,
    contact: false,
    address: false,
    emergency: false
  });
  
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  // Fetch profile data on component mount
  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(BASE_API_URL + 'api/profile/', {
        headers: {
          "Authorization": "Bearer " + getTokens().access_token
        },
      });
      if (response.ok) {
        const data = await response.json();
        setProfileData(data);
        
        // If there's a profile image, set the preview
        if (data.profile_image) {
          setImagePreview(data.profile_image_url);
        }
      } else {
        console.error("Can't get profile data");
      }
    } catch (error) {
      console.error('Error fetching profile data:', error);
    } finally {
      setIsLoading(false);
    }
  };


  const handleSave = async (section) => {
  setIsSaving(true);
  
  try {
    const formData = new FormData();
    
    // Add only non-empty and non-null profile data to formData
    Object.keys(profileData).forEach(key => {
      // Skip these keys entirely
      if (key === 'profile_image' || key === 'created_at' || key === 'updated_at') {
        return;
      }
      
      const value = profileData[key];
      
      // Only add the field if it's not null, undefined, or empty string
      if (value !== null && value !== undefined && value !== '') {
        formData.append(key, value);
      }
    });
    
    // Add the image file if selected
    if (selectedImage) {
      formData.append('profile_image', selectedImage);
    }
    
    const response = await fetch(BASE_API_URL + 'api/profile/', {
      method: 'PATCH',
      headers: {
        "Authorization": "Bearer " + getTokens().access_token
      },
      body: formData,
    });
    
    if (response.ok) {
      let updatedData = await response.json();
      updatedData = updatedData.data
      setProfileData(updatedData);
      setIsEditing(prev => ({ ...prev, [section]: false }));
      setSelectedImage(null);
      
      // If there's a profile image, update the preview
      if (updatedData.profile_image) {
        setImagePreview(updatedData.profile_image_url);
      }
      
      // Show success message
      showMessage('success','Profile updated successfully!');
    } else {
      console.error('Failed to update profile');
      const errorData = await response.json();
      showMessage("error', "`Error: ${errorData.message || 'Failed to update profile'}`);
    }
  } catch (error) {
    console.error('Error updating profile:', error);
    showMessage('error', 'An unexpected error occurred');
  } finally {
    setIsSaving(false);
  }
};

  const handleInputChange = (e, section) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      
      // Create a preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  

  const formatDate = (dateString) => {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (isLoading || isSaving) {
    return (
      <div className="p-4 md:p-6 text-gray-100 flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 text-gray-100 admin">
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
              {imagePreview ? (
                <img 
                  src={imagePreview} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-gray-400">No Photo</span>
              )}
            </motion.div>
          </motion.div>
          <label htmlFor="profile-image-upload" className="text-primary hover:text-primary-dark cursor-pointer">
            <input
              id="profile-image-upload"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
            {imagePreview ? 'Change Photo' : 'Upload Photo'}
          </label>
          {selectedImage && (
            <button onClick={handleSave}>Save</button>
          )}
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
              {isEditing.profile ? (
                <div className="flex gap-2">
                  <motion.button 
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    onClick={() => handleSave('profile')}
                    disabled={isSaving}
                    className="text-green-500 hover:text-green-400 cursor-pointer"
                  >
                    <FiSave size={20} />
                  </motion.button>
                  <motion.button 
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    onClick={() => setIsEditing(prev => ({ ...prev, profile: false }))}
                    className="text-red-500 hover:text-red-400 cursor-pointer"
                  >
                    <FiX size={20} />
                  </motion.button>
                </div>
              ) : (
                <motion.div variants={iconVariants} whileHover="hover">
                  <FiEdit 
                    className="cursor-pointer" 
                    onClick={() => setIsEditing(prev => ({ ...prev, profile: true }))}
                  />
                </motion.div>
              )}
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
                {isEditing.profile ? (
                  <input
                    type="text"
                    name="full_name"
                    value={profileData.full_name}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white rounded p-2 w-full"
                  />
                ) : (
                  <p className="font-medium">{profileData.full_name || "Not provided"}</p>
                )}
              </motion.div>
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.5 }}
              >
                <p className="text-sm text-gray-400">Date of Birth</p>
                {isEditing.profile ? (
                  <input
                    type="date"
                    name="date_of_birth"
                    value={profileData.date_of_birth || ''}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white rounded p-2 w-full"
                  />
                ) : (
                  <p className="font-medium">{formatDate(profileData.date_of_birth) || "Not provided"}</p>
                )}
              </motion.div>
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.5 }}
              >
                <p className="text-sm text-gray-400">Gender</p>
                {isEditing.profile ? (
                  <select
                    name="gender"
                    value={profileData.gender}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white rounded p-2 w-full"
                  >
                    <option value="unspecified">Unspecified</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                ) : (
                  <p className="font-medium capitalize">{profileData.gender}</p>
                )}
              </motion.div>
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
              >
                <p className="text-sm text-gray-400">Country</p>
                {isEditing.profile ? (
                  <input
                    type="text"
                    name="country"
                    value={profileData.country}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white rounded p-2 w-full"
                  />
                ) : (
                  <p className="font-medium">{profileData.country || "Not provided"}</p>
                )}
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
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Contact Info</h3>
              {isEditing.contact ? (
                <div className="flex gap-2">
                  <motion.button 
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    onClick={() => handleSave('contact')}
                    disabled={isSaving}
                    className="text-green-500 hover:text-green-400 cursor-pointer"
                  >
                    <FiSave size={20} />
                  </motion.button>
                  <motion.button 
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    onClick={() => setIsEditing(prev => ({ ...prev, contact: false }))}
                    className="text-red-500 hover:text-red-400 cursor-pointer"
                  >
                    <FiX size={20} />
                  </motion.button>
                </div>
              ) : (
                <motion.div variants={iconVariants} whileHover="hover">
                  <FiEdit 
                    className="cursor-pointer" 
                    onClick={() => setIsEditing(prev => ({ ...prev, contact: true }))}
                  />
                </motion.div>
              )}
            </div>
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: 0.6 }}
            >
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.5 }}
              >
                <p className="text-sm text-gray-400">Phone Number</p>
                {isEditing.contact ? (
                  <input
                    type="tel"
                    name="phone_number"
                    value={profileData.phone_number}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white rounded p-2 w-full"
                  />
                ) : (
                  <p className="font-medium">{profileData.phone_number || "Not provided"}</p>
                )}
              </motion.div>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.5 }}
              >
                <p className="text-sm text-gray-400">Email Address</p>
                {isEditing.contact ? (
                  <input
                    type="email"
                    disabled
                    name="contact_email"
                    value={profileData.contact_email}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-gray-50 cursor-not-allowed rounded p-2 w-full"
                  />
                ) : (
                  <p className="font-medium">{profileData.contact_email || "Not provided"}</p>
                )}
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
              {isEditing.address ? (
                <div className="flex gap-2">
                  <motion.button 
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    onClick={() => handleSave('address')}
                    disabled={isSaving}
                    className="text-green-500 hover:text-green-400 cursor-pointer"
                  >
                    <FiSave size={20} />
                  </motion.button>
                  <motion.button 
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    onClick={() => setIsEditing(prev => ({ ...prev, address: false }))}
                    className="text-red-500 hover:text-red-400 cursor-pointer"
                  >
                    <FiX size={20} />
                  </motion.button>
                </div>
              ) : (
                <motion.div variants={iconVariants} whileHover="hover">
                  <FiEdit 
                    className="cursor-pointer" 
                    onClick={() => setIsEditing(prev => ({ ...prev, address: true }))}
                  />
                </motion.div>
              )}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.6 }}
            >
              {isEditing.address ? (
                <textarea
                  name="address"
                  value={profileData.address}
                  onChange={handleInputChange}
                  className="bg-gray-700 text-white rounded p-2 w-full h-24"
                />
              ) : (
                <p className="font-medium">{profileData.address || "Not provided"}</p>
              )}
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
              {isEditing.emergency ? (
                <div className="flex gap-2">
                  <motion.button 
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    onClick={() => handleSave('emergency')}
                    disabled={isSaving}
                    className="text-green-500 hover:text-green-400 cursor-pointer"
                  >
                    <FiSave size={20} />
                  </motion.button>
                  <motion.button 
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    onClick={() => setIsEditing(prev => ({ ...prev, emergency: false }))}
                    className="text-red-500 hover:text-red-400 cursor-pointer"
                  >
                    <FiX size={20} />
                  </motion.button>
                </div>
              ) : (
                <motion.div variants={iconVariants} whileHover="hover">
                  <FiEdit 
                    className="cursor-pointer" 
                    onClick={() => setIsEditing(prev => ({ ...prev, emergency: true }))}
                  />
                </motion.div>
              )}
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
                {isEditing.emergency ? (
                  <input
                    type="text"
                    name="emergency_contact_name"
                    value={profileData.emergency_contact_name}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white rounded p-2 w-full"
                  />
                ) : (
                  <p className="font-medium">{profileData.emergency_contact_name || "Not provided"}</p>
                )}
              </motion.div>
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.9, duration: 0.5 }}
              >
                <p className="text-sm text-gray-400">Relationship</p>
                {isEditing.emergency ? (
                  <input
                    type="text"
                    name="emergency_contact_relationship"
                    value={profileData.emergency_contact_relationship}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white rounded p-2 w-full"
                  />
                ) : (
                  <p className="font-medium">{profileData.emergency_contact_relationship || "Not provided"}</p>
                )}
              </motion.div>
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 2.0, duration: 0.5 }}
              >
                <p className="text-sm text-gray-400">Phone Number</p>
                {isEditing.emergency ? (
                  <input
                    type="tel"
                    name="emergency_contact_phone"
                    value={profileData.emergency_contact_phone}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white rounded p-2 w-full"
                  />
                ) : (
                  <p className="font-medium">{profileData.emergency_contact_phone || "Not provided"}</p>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}