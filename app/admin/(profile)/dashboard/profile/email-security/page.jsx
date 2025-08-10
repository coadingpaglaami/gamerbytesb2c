'use client'

import React, { useState } from 'react';

export default function AccountSettingsPage() {
  // Email states
  const [emailData, setEmailData] = useState({
    primary: 'user@example.com',
    backup: '',
    marketing: true,
    productUpdates: true,
    securityAlerts: true
  });

  // Password states
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isEmailSaving, setIsEmailSaving] = useState(false);
  const [isPasswordSaving, setIsPasswordSaving] = useState(false);

  const handleEmailChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEmailData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const saveEmailPreferences = async (e) => {
    e.preventDefault();
    setIsEmailSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsEmailSaving(false);
    // In a real app, you would show a success message here
  };

  const updatePassword = async (e) => {
    e.preventDefault();
    setIsPasswordSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setPasswordData({ current: '', new: '', confirm: '' });
    setIsPasswordSaving(false);
    // In a real app, you would show a success message here
  };

  return (
    <div className="p-4 space-y-6">
      {/* Email Preferences Section */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-5">
        <h5 className="text-lg font-semibold text-gray-100 mb-4">Email Preferences</h5>
        
        <form onSubmit={saveEmailPreferences} className="space-y-6">
            

          <div className="space-y-4">
            <div>
              <label htmlFor="primaryEmail" className="block text-sm font-medium text-gray-300 mb-1">
                Primary Email Address *
              </label>
              <input
                type="email"
                id="primaryEmail"
                name="primary"
                value={emailData.primary}
                onChange={handleEmailChange}
                required
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-gray-200 focus:outline-none focus:ring-1 focus:ring-[#41E3E6]"
              />
            </div>

            <div>
              <label htmlFor="backupEmail" className="block text-sm font-medium text-gray-300 mb-1">
                Backup Email Address (Optional)
              </label>
              <input
                type="email"
                id="backupEmail"
                name="backup"
                value={emailData.backup}
                onChange={handleEmailChange}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-gray-200 focus:outline-none focus:ring-1 focus:ring-[#41E3E6]"
                placeholder="Enter a backup email"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isEmailSaving}
              className={`px-4 py-2 bg-[#41E3E6] rounded-md hover:bg-[#38c9cc] transition ${
                isEmailSaving ? 'opacity-70 cursor-not-allowed' : ''
              }`}
            >
              {isEmailSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>

      {/* Security Section */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-5">
        <h5 className="text-lg font-semibold text-gray-100 mb-4">Security</h5>
        <p className="text-sm text-gray-300 mb-6">Keep your account secure by updating your password and enabling extra security</p>
        
        <form onSubmit={updatePassword} className="space-y-4">
          <div>
            <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-300 mb-1">
              Current Password *
            </label>
            <div className="relative z-[-1]">
              <input
                type={showPassword ? "text" : "password"}
                id="currentPassword"
                name="current"
                value={passwordData.current}
                onChange={handlePasswordChange}
                placeholder='Enter your current password'
                required
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-gray-200 focus:outline-none focus:ring-1 focus:ring-[#41E3E6]"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-300"
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                    <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="newPassword" className="block text-sm font-medium text-gray-300 mb-1">
              New Password *
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="newPassword"
              placeholder='Enter your password'
              name="new"
              value={passwordData.new}
              onChange={handlePasswordChange}
              required
              minLength={8}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-gray-200 focus:outline-none focus:ring-1 focus:ring-[#41E3E6]"
            />
            <p className="!text-xs text-gray-400 mt-1">Minimum 8 characters</p>
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-1">
              Confirm New Password *
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="confirmPassword"
              name="confirm"
              placeholder='Enter your confirm password'
              value={passwordData.confirm}
              onChange={handlePasswordChange}
              required
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-gray-200 focus:outline-none focus:ring-1 focus:ring-[#41E3E6]"
            />
            {passwordData.new && passwordData.new !== passwordData.confirm && (
              <p className="text-xs text-red-400 mt-1">Passwords don't match</p>
            )}
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={isPasswordSaving || passwordData.new.length < 8 || passwordData.new !== passwordData.confirm}
              className={`px-4 py-2 bg-[#41E3E6] rounded-md hover:bg-[#38c9cc] transition ${
                (isPasswordSaving || passwordData.new.length < 8 || passwordData.new !== passwordData.confirm) ? 'opacity-70 cursor-not-allowed' : ''
              }`}
            >
              {isPasswordSaving ? 'Updating...' : 'Update Password'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}