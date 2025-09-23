'use client'

import Loader from '@/components/Loader';
import { useAdminNotification } from '@/context/AdminNotificationContext';
import { getTokens } from '@/utils/cookies';
import { BASE_API_URL } from '@/utils/static';
import React, { useState, useRef, useEffect } from 'react';

export default function ProfilePage() {
  const [profileImage, setProfileImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [formData, setFormData] = useState({
    companyName: '',
    industryType: '',
    email: '',
    phone: '',
    address: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef(null);
  const { showMessage } = useAdminNotification()
  const [loading, setLoading] = useState(true);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  async function getAdminProfileInfo() {
    setLoading(true);
    try {
      const res = await fetch(BASE_API_URL + "api/company-profile/", {
        method: "GET",
        headers: {
          "Authorization": "Bearer " + getTokens().access_token,
          "Content-Type": "application/json"
        }
      });

      if (!res.ok) {
        throw new Error('Failed to fetch profile');
      }

      const data = await res.json();

      setFormData({

        companyName: data.company_name || '',
        industryType: data.industry_type || '',
        email: data.company_email || '',
        phone: data.company_phone || '',
        address: data.company_address || ''
      });

      if (data.image_url) {
        setPreviewImage(data.image_url);
      }

    } catch (error) {
      console.error('Error fetching profile:', error);
      showMessage('error', error.message || "Can't get admin profile");
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const form = new FormData();
      form.append("company_name", formData.companyName);
      form.append("industry_type", formData.industryType);
      form.append("company_email", formData.email);
      form.append("company_address", formData.address);

      if (profileImage) {
        form.append('image', profileImage);
      }

      const res = await fetch(BASE_API_URL + "api/company-profile/", {
        method: "PATCH",
        headers: {
          "Authorization": "Bearer " + getTokens().access_token,
        },
        body: form
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Failed to update profile');
      }

      const result = await res.json();
      showMessage('success', 'Profile updated successfully!');
      getAdminProfileInfo(); // Refresh profile data

    } catch (error) {
      console.error('Error updating profile:', error);
      showMessage('error', error.message || 'Failed to update profile. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    console.log("hello world")
    getAdminProfileInfo();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="p-6">
      <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-700">
        {/* Header */}
        <div className="bg-gradient-to-r border-b border-gray-500 p-6 text-white">
          <h5 className="text-3xl font-bold">Company Settings</h5>
          <p className="">Manage your company information and preferences</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-8">
          {/* Profile Image Section */}
          <div className="flex flex-col md:flex-row items-start gap-8">
            <div className="flex flex-col items-center">
              <div className="relative group">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-700 shadow-lg relative">
                  <img
                    src={previewImage || "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current.click()}
                  className="absolute -bottom-2 -right-2 bg-cyan-500 text-white rounded-full p-2 hover:bg-cyan-600 transition-all shadow-md hover:shadow-lg"
                  aria-label="Change profile photo"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                  </svg>
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  className="hidden"
                  accept="image/*"
                />
              </div>
            </div>

            <div className="flex-1">
              <h5 className="text-xl font-semibold text-gray-200">Company Logo</h5>
              <p className="text-gray-400">We recommend using an image of at least 300x300 pixels in .jpg or .png format</p>
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current.click()}
                  className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 hover:bg-gray-600 transition"
                >
                  Upload New
                </button>
                {previewImage && (
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewImage(null);
                      setProfileImage(null);
                    }}
                    className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 hover:bg-gray-600 transition"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700"></div>

          {/* Personal Information */}
          <div className="space-y-6">
            <h4 className="text-xl font-semibold text-gray-200">Company Name</h4>

            {/* Name Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="companyName" className="block text-sm font-medium text-gray-300 mb-1">Company Name</label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
                  placeholder="Enter your company name"
                />
              </div>
              <div>
                <label htmlFor="industryType" className="block text-sm font-medium text-gray-300 mb-1">Industry Type</label>
                <input
                  type="text"
                  id="industryType"
                  name="industryType"
                  value={formData.industryType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
                  placeholder="Enter your industry type"
                />
              </div>
            </div>

            {/* Job Title */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Company email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
                placeholder="yourmail@company.com"
              />
            </div>

            {/* Bio */}
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-300 mb-1">Company address</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                rows="4"
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
                placeholder="Street, City, State, Zip Code"
              ></textarea>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700"></div>

          {/* Save Button */}
          <div className="flex justify-end gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-md hover:from-cyan-700 hover:to-blue-700 transition focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-gray-800 ${isSubmitting ? 'cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </>
              ) : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}