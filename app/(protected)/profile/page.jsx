import React from "react";
import { FiEdit } from "react-icons/fi";

export default function ProfilePage() {
  return (
    <div className="p-4 md:p-6 text-gray-100">
      {/* Header */}
      <h2 className="text-2xl md:text-3xl font-bold mb-6">My Profile</h2>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Section - Profile Photo */}
        <div className="border border-ash rounded-lg p-4 h-fit flex flex-col items-center w-full lg:w-1/3">
          <h3 className="text-lg font-semibold mb-4 self-start">Profile Photo</h3>
          <div className="relative mb-4">
            <div className="w-40 h-40 rounded-full bg-gray-700 flex items-center justify-center overflow-hidden">
              {/* Replace with your image */}
              <span className="text-gray-400">Photo</span>
            </div>
          </div>
          <button className="text-primary hover:text-primary-dark cursor-pointer">
            Change Photo
          </button>
        </div>

        {/* Right Section - Profile Info Cards */}
        <div className="w-full lg:w-2/3 space-y-6">
          {/* Profile Information Card */}
          <div className="border border-ash rounded-lg p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Profile Information</h3>
              <FiEdit className="cursor-pointer" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-400">Full Name</p>
                <p className="font-medium">John Doe</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Date of Birth</p>
                <p className="font-medium">January 1, 1990</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Gender</p>
                <p className="font-medium">Male</p>
              </div>
            </div>
          </div>

          {/* Contact Info Card */}
          <div className="border border-ash rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-400">Phone Number</p>
                <p className="font-medium">+1 (555) 123-4567</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Email Address</p>
                <p className="font-medium">john.doe@example.com</p>
              </div>
              <div className="pt-2">
                <button className="text-primary hover:text-primary-dark cursor-pointer text-sm">
                  + Add WhatsApp/Another Number
                </button>
              </div>
            </div>
          </div>

          {/* Address Card */}
          <div className="border border-ash rounded-lg p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Address</h3>
              <FiEdit className="cursor-pointer" />
            </div>
            <div>
              <p className="font-medium">123 Streetname</p>
              <p className="font-medium">New Orleans</p>
              <p className="font-medium">LA 70115</p>
            </div>
          </div>

          {/* Emergency Contact Card */}
          <div className="border border-ash rounded-lg p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Emergency Contact</h3>
              <FiEdit className="cursor-pointer" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-400">Contact Name</p>
                <p className="font-medium">Jane Smith</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Relationship</p>
                <p className="font-medium">Spouse</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Phone Number</p>
                <p className="font-medium">+1 (555) 987-6543</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}