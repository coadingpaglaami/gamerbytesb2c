'use client'

import { Heart, Mail, ToolCase } from 'lucide-react';
import React, { useState } from 'react';

export default function NotificationSettingsPage() {
    const [notificationSettings, setNotificationSettings] = useState({
        productListings: true,
        messageAlerts: true,
        serviceUpdates: true,
        emailNotifications: true,
        pushNotifications: true,
        smsNotifications: false
    });

    const [isSaving, setIsSaving] = useState(false);

    const handleToggleChange = (setting) => {
        setNotificationSettings(prev => ({
            ...prev,
            [setting]: !prev[setting]
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            console.log('Notification settings saved:', notificationSettings);
            alert('Notification preferences updated successfully!');
        } catch (error) {
            console.error('Error saving settings:', error);
            alert('Failed to update preferences. Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="p-6">
            <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-700">
                {/* Header */}
                <div className="bg-gradient-to-r p-6 text-white border-b border-gray-500">
                    <h4 className="text-2xl font-bold">Notification Settings</h4>
                    <p className="opacity-90 mt-1">Choose how and when you want to receive notifications</p>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-8">
                    {/* Notification Categories */}
                    <div className="space-y-6">
                        <h4 className="text-xl font-semibold text-gray-200">Notification Preferences</h4>

                        {/* Notification Type Cards */}
                        <div className="space-y-4">
                            {/* New Product Listings */}
                            <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg border border-gray-600">
                                <div className='flex items-center gap-3 justify-center'>
                                    <Heart size={50} className="text-[#C084FC] mb-2 p-3 rounded-full bg-[#C084FC]/50" />
                                    <div>
                                        <h5 className="font-medium text-gray-200">New Product Listings</h5>
                                        <p className="text-sm text-gray-400">Receive updates about new product listings</p>
                                    </div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={notificationSettings.productListings}
                                        onChange={() => handleToggleChange('productListings')}
                                        className="sr-only peer"
                                    />
                                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                </label>
                            </div>

                            {/* New Message Alerts */}
                            <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg border border-gray-600">
                                <div className='flex items-center gap-3 justify-center'>
                                    <Mail size={50} className="text-[#41E3E6] mb-2 p-3 rounded-full bg-[#41E3E6]/50" />
                                    <div>
                                        <h5 className="font-medium text-gray-200">New Product Listings</h5>
                                        <p className="text-sm text-gray-400">Receive updates about new product listings</p>
                                    </div>
                                </div>

                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={notificationSettings.messageAlerts}
                                        onChange={() => handleToggleChange('messageAlerts')}
                                        className="sr-only peer"
                                    />
                                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                </label>
                            </div>

                            {/* Service Updates */}
                            <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg border border-gray-600">
                                <div className='flex items-center gap-3 justify-center'>
                                    <ToolCase size={50} className="text-[#EA580C] mb-2 p-3 rounded-full bg-[#EA580C]/50" />
                                    <div>
                                        <h5 className="font-medium text-gray-200">New Product Listings</h5>
                                        <p className="text-sm text-gray-400">Receive updates about new product listings</p>
                                    </div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={notificationSettings.serviceUpdates}
                                        onChange={() => handleToggleChange('serviceUpdates')}
                                        className="sr-only peer"
                                    />
                                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                </label>
                            </div>
                        </div>
                    </div>



                    {/* Divider */}
                    <div className="border-t border-gray-700"></div>

                    {/* Save Button */}
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={isSaving}
                            className={`px-6 py-2 bg-gradient-to-r text-[black] rounded-md  transition focus:outline-none focus:ring-2 bg-[#41E3E6] ${isSaving ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {isSaving ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Saving...
                                </>
                            ) : 'Update Preferences'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}