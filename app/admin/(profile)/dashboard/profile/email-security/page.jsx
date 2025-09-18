'use client'

import Loader from '@/components/Loader';
import { useAdminNotification } from '@/context/AdminNotificationContext';
import { getTokens } from '@/utils/cookies';
import { BASE_API_URL } from '@/utils/static';
import React, { useEffect, useState } from 'react';

export default function AccountSettingsPage() {
 // Email states
  const [emailData, setEmailData] = useState({
    primary: '',
    backup: '',
    marketing: true,
    productUpdates: true,
    securityAlerts: true
  });

  const [loading, setLoading] = useState(true)

  // Password states
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isEmailSaving, setIsEmailSaving] = useState(false);
  const [isPasswordSaving, setIsPasswordSaving] = useState(false);

  const {showMessage} = useAdminNotification();
  const handleEmailChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEmailData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  async function handleUpdateBackupEmail() {
    setLoading(true)
    try {
      const response = await fetch(BASE_API_URL + 'api/email-preferences/', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getTokens().access_token}`
        },
        body: JSON.stringify({
          backup_email: emailData.backup
        })
      });
      const data = await response.json();
      if (response.status !== 200) throw new Error(data.detail || 'Failed to update email preferences');
        getPrimaryBackupEmails()

    } catch (error) {
      console.log(error)
    }finally{
      setLoading(false)
    }
  }

  async function getPrimaryBackupEmails() {
    setLoading(true)
    try {
      const response = await fetch(BASE_API_URL + 'api/email-preferences/', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getTokens().access_token}`
        }
      });

      const data = await response.json();
      if (response.status !== 200) throw new Error(data.detail || 'Failed to fetch email preferences');
      setEmailData((prev) => ({
        ...prev,
        primary: data.primary_email || '',
        backup: data.backup_email || '',
      }));
    } catch (error) {
      console.log(error)
    }finally{
      setLoading(false)
    }
  }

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
    await handleUpdateBackupEmail(e)
    setIsEmailSaving(false);
    // In a real app, you would show a success message here
  };

  const updatePassword = async (e) => {
    e.preventDefault();
    setIsPasswordSaving(true);
    setLoading(true)

    try {
      const response = await fetch(BASE_API_URL + 'api/change-password/', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getTokens().access_token}`
        },
        body: JSON.stringify({
          current_password: passwordData.current,
          new_password: passwordData.new,
          confirm_new_password: passwordData.confirm
        })
      });
      const data = await response.json();
      if (response.status !== 200) alert(data.current_password)
      else {
        showMessage("success", 'Password updated successfully', 'success');
        setPasswordData({ current: '', new: '', confirm: '' });
      }
    } catch (error) {
      console.log(error)
    }finally{
      setLoading(false)
    }

    // setPasswordData({ current: '', new: '', confirm: '' });
    setIsPasswordSaving(false);
    // In a real app, you would show a success message here
  };




  useEffect(() => {
    getPrimaryBackupEmails()
  }, [])

  if(loading){
   return <Loader />
  }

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
                disabled
                id="primaryEmail"
                name="primary"
                value={emailData.primary}
                onChange={handleEmailChange}
                required
                className="w-full px-3 py-2 bg-gray-700 !text-gray-400 border border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-[#41E3E6]"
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
              className={`px-4 py-2 bg-[#41E3E6] rounded-md text-[black] hover:bg-[#38c9cc] transition ${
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
            <div className="">
              <input
                type={showPassword ? "text" : "password"}
                id="currentPassword"
                name="current"
                value={passwordData.current}
                onChange={handlePasswordChange}
                placeholder='Enter your current password'
                required
                className="w-full px-3 py-2 bg-gray-700 border z-[10] border-gray-600 rounded text-gray-200 focus:outline-none focus:ring-1 focus:ring-[#41E3E6]"
              />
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
              className={`px-4 py-2 bg-[#41E3E6] text-[black] rounded-md hover:bg-[#38c9cc] transition ${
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