'use client'

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';
import { BASE_API_URL } from '@/utils/static';
import { Eye, EyeOff } from 'lucide-react';

export default function page() {
  const [step, setStep] = useState('email');
  const [isLoading, setIsLoading] = useState(false);

  // Form states
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [resetPassword1, setResetPassword1] = useState(false);
  const [resetPassword2, setResetPassword2] = useState(false);

  // For countdown timer
  const [counter, setCounter] = useState(0);
  const timerRef = useRef(null);

  // API functions
  const sendOtp = async (email) => {
    setIsLoading(true);
    setError('');
    const newErrors = {};
    if (email) {
      newErrors.email = ["Email is required"];
    } else {
      const email = email.trim();
      const emailErrors = [];

      // Basic email format check
      if (!/\S+@\S+\.\S+/.test(email)) {
        emailErrors.push("Email is invalid");
      }

      // Check for special characters before @
      const localPart = email.split('@')[0];
      if (localPart && /[^a-zA-Z0-9._+-]/.test(localPart)) {
        emailErrors.push("Email contains invalid characters before @");
      }

      if (emailErrors.length > 0) {
        throw new Error("Please enter a valid email");
      }
    }

    try {
      const formData = new FormData();
      formData.append('email', email);

      const res = await fetch(`${BASE_API_URL}api/send-otp/`, {
        method: 'POST',
        body: formData
      });

      if (!res.ok) {


        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || errorData.email || 'Failed to send OTP');
      }

      const data = await res.json();
      return data.success ?? true;
    } catch (err) {
      setError(err.message || 'Failed to send OTP. Please try again.');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOtp = async (email, otp) => {
    setIsLoading(true);
    setOtpError('');
    try {
      const formData = new FormData();
      formData.append('email', email);
      formData.append('code', otp);

      const res = await fetch(`${BASE_API_URL}api/verify-otp/`, {
        method: 'POST',
        body: formData
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to verify OTP');
      }

      const data = await res.json();
      return data.message == 'OTP verified successfully.' ?? false;
    } catch (err) {
      setOtpError(err.message || 'Failed to verify OTP. Please try again.');
      return false;
    } finally {
      setIsLoading(false);
    }
  };
  

  const updatePassword = async (otp, email, newPassword, confirmPassword) => {
    setIsLoading(true);
    setError('');

    try {
      // Validate password is provided
      if (!newPassword) {
        throw new Error("Password is required");
      }

      // Validate passwords match
      if (newPassword !== confirmPassword) {
        throw new Error("Password and confirm password should be same");
      }

      // Validate password strength
      const passwordErrors = [];

      // Check minimum length
      if (newPassword.length < 6) {
        passwordErrors.push("Password must be at least 6 characters long");
      }

      // Check if password contains only numbers
      if (/^\d+$/.test(newPassword)) {
        passwordErrors.push("Please mix up with characters, numbers and alphabet");
      }
      // Check if password contains only letters
      else if (/^[a-zA-Z]+$/.test(newPassword)) {
        passwordErrors.push("Please mix up with characters, numbers and alphabet");
      }
      // Check for proper mix of character types
      else {
        const hasLetter = /[a-zA-Z]/.test(newPassword);
        const hasNumber = /\d/.test(newPassword);

        if (!hasLetter || !hasNumber) {
          passwordErrors.push("Please mix up with characters, numbers and alphabet");
        }
      }

      // If there are any validation errors, throw them
      if (passwordErrors.length > 0) {
        throw new Error(passwordErrors.join(', '));
      }

      // If validation passes, make the API call
      const formData = new FormData();
      formData.append('email', email);
      formData.append('new_password', newPassword);
      formData.append('confirm_password', confirmPassword);
      formData.append('otp', otp);

      const res = await fetch(`${BASE_API_URL}api/reset-password/`, {
        method: 'POST',
        body: formData
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to reset password');
      }

      const data = await res.json();
      return data.success ?? true;

    } catch (err) {
      // Set the error state and re-throw the error so the caller can handle it
      setError(err.message || 'Failed to reset password. Please try again.');
      throw err; // Re-throw the error
    } finally {
      setIsLoading(false);
    }
  };


  // Handlers
  // const handleSendOtp = async (e) => {
  //   e.preventDefault();
  //   if (!email) {
  //     setError('Please enter your email');
  //     return;
  //   }

  //   const success = await sendOtp(email);
  //   if (success) {
  //     setStep('verify');
  //     setOtp('');
  //     setOtpError('');
  //     setCounter(30);
  //   }
  // };
  // const handleSendOtp = async (e) => {
  //   e.preventDefault();
  //   if (!email) {
  //     setError('Please enter your email');
  //     return;
  //   }

  //   const success = await sendOtp(email);
  //   if (success) {
  //     setStep('verify');
  //     setOtp('');
  //     setOtpError('');
  //     setCounter(30);
  //   }
  // };
  const handleSendOtp = async (e) => {
    e.preventDefault();

    // 1️⃣ Check if email is empty

    // 1️⃣ Check if email is empty
    if (!email) {
      setError('Please enter your email');
      return;
    }

    // 2️⃣ Validate email format strictly
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[A-Za-z]{2,}$/;
    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address');
      return;
    }


    // 4️⃣ Call the OTP API
    const success = await sendOtp(email);


    if (success) {
      setStep('verify');
      setOtp('');
      setOtpError('');
      setCounter(30);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (otp.length !== 6) {
      setOtpError('Please enter a valid 6-digit code');
      return;
    }

    const isValid = await verifyOtp(email, otp);
    if (isValid) {
      setStep('reset');
      setOtpError('');
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long");
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    
      const success = await updatePassword(otp, email, password, confirmPassword);
      if (success) {
        setStep('success');
        setError('');
      }
    };
  
    const resendOtp = async () => {
      const success = await sendOtp(email);
      if (success) {
        setOtpError('');
        setCounter(30);
      }
    };

    // Countdown timer effect
    useEffect(() => {
      if (counter > 0) {
        timerRef.current = setTimeout(() => setCounter(counter - 1), 1000);
      }

      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    }, [counter]);

    // Handle input change for individual digits
    const inputsRef = useRef([]);

    const handleChange = (e, idx) => {
      const val = e.target.value;
      if (/^\d?$/.test(val)) {
        // Update otp string at idx
        let otpArr = otp.split('');
        otpArr[idx] = val;
        const newOtp = otpArr.join('').substring(0, 6);
        setOtp(newOtp);

        // Move focus to next input if digit entered
        if (val && idx < 5) {
          inputsRef.current[idx + 1]?.focus();
        }
      }
    };

    const handleKeyDown = (e, idx) => {
      if (e.key === 'Backspace') {
        if (!otp[idx] && idx > 0) {
          // Move focus to previous input if current is empty and backspace pressed
          inputsRef.current[idx - 1]?.focus();
        }

        // Clear the current digit
        let otpArr = otp.split('');
        otpArr[idx] = '';
        setOtp(otpArr.join(''));
      }
    };

    // Handle paste event
    const handlePaste = (e) => {
      e.preventDefault();
      const pastedData = e.clipboardData.getData('text/plain').trim();

      // Only allow numbers and exactly 6 digits
      if (/^\d{6}$/.test(pastedData)) {
        setOtp(pastedData);

        // Focus the last input after paste
        setTimeout(() => {
          if (inputsRef.current[5]) {
            inputsRef.current[5].focus();
          }
        }, 0);
      }
    };

    // Create array for 6 digits
    const digits = otp.padEnd(6, ' ').split('');

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <AnimatePresence mode="wait">
          {step === 'email' && (
            <motion.div
              key="email"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
            >
              <motion.h2
                className="text-center font-bold text-2xl"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Forget Password
              </motion.h2>

              {error && (
                <motion.p
                  className="text-red-500 text-center mt-2"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {error}
                </motion.p>
              )}

              <motion.form
                className="grid gap-5 mt-6"
                onSubmit={handleSendOtp}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <motion.label
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                >
                  <motion.p
                    className="!text-md mb-2 font-thin"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 }}
                  >
                    Email
                  </motion.p>
                  <motion.input
                    type="email"
                    className="bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none"
                    placeholder="Enter your email..."
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    disabled={isLoading}
                    pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[A-Za-z]{2,}$"
                    whileFocus={{
                      scale: 1.02,
                      boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  />


                </motion.label>

                <motion.button
                  type="submit"
                  className="btn !w-full mt-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isLoading}
                >
                  {isLoading ? 'Sending...' : 'Get OTP'}
                </motion.button>
              </motion.form>
            </motion.div>
          )}

          {step == 'verify' && (
            <motion.div
              key="verify"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
            >
              <motion.h2
                className="text-center font-bold text-2xl"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Verify Identity
              </motion.h2>

              <motion.p
                className="text-center mt-2 mb-6 text-white/70"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                Please input the verification code sent to your email <br />
                <motion.span
                  className="font-semibold text-green"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, delay: 0.4 }}
                >
                  {email}
                </motion.span>
              </motion.p>

              <motion.form
                className="grid gap-5"
                onSubmit={handleVerifyOtp}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <motion.div
                  className="flex justify-center gap-3 mb-2"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  onPaste={handlePaste}
                >
                  {digits.map((digit, i) => (
                    <motion.input
                      key={i}
                      ref={el => (inputsRef.current[i] = el)}
                      type="text"
                      inputMode="numeric"
                      pattern="\d*"
                      maxLength={1}
                      value={digit === ' ' ? '' : digit}
                      onChange={e => handleChange(e, i)}
                      onKeyDown={e => handleKeyDown(e, i)}
                      onPaste={handlePaste}
                      className={`w-12 h-14 text-center !text-[white] text-xl font-mono rounded-lg border-2
                    ${digit !== ' ' ? 'border-green-500' : 'border-white/30'}
                    focus:outline-none focus:border-green-600 transition`}
                      autoFocus={i === 0}
                      required
                      disabled={isLoading}
                      initial={{ opacity: 0, scale: 0, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        delay: 0.6 + i * 0.1
                      }}
                      whileFocus={{
                        scale: 1.1,
                        boxShadow: "0 0 20px rgba(34, 197, 94, 0.3)"
                      }}
                      whileHover={{ y: -2 }}
                    />
                  ))}
                </motion.div>


                <AnimatePresence>
                  {otpError && (
                    <motion.p
                      className="text-red-500 text-center text-sm mb-3"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      {otpError}
                    </motion.p>
                  )}
                </AnimatePresence>

                <motion.button
                  type="submit"
                  disabled={otp.length !== 6 || isLoading}
                  className={`${otp.length !== 6 || isLoading ? "auth-btn-disable btn mb-5 rounded-lg !w-full disabled:cursor-not-allowed" : "btn !w-full mb-3"}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.1 }}
                  whileHover={otp.length === 6 && !isLoading ? {
                    scale: 1.02,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
                  } : {}}
                  whileTap={otp.length === 6 && !isLoading ? { scale: 0.98 } : {}}
                >
                  {isLoading ? 'Verifying...' : 'Verify Code'}
                </motion.button>
              </motion.form>

              <motion.button
                disabled={counter > 0 || isLoading}
                onClick={resendOtp}
                className={`${counter > 0 || isLoading ? "btn-secondary disabled:opacity-50 !w-full disabled:cursor-not-allowed" : "btn !w-full"}`}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.2 }}
                whileHover={counter === 0 && !isLoading ? {
                  scale: 1.02,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
                } : {}}
                whileTap={counter === 0 && !isLoading ? { scale: 0.98 } : {}}
              >
                <motion.span
                  key={counter}
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.1 }}
                >
                  {counter > 0 ? `Resend code (${counter}s)` : 'Resend code'}
                </motion.span>
              </motion.button>
            </motion.div>
          )}

          {step == 'reset' && (
            <motion.div
              key="reset"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
            >
              <motion.h2
                className="text-center font-bold text-2xl"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Reset Password
              </motion.h2>

              {error && (
                <motion.p
                  className="text-red-500 text-center mt-2"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {error}
                </motion.p>
              )}

              <motion.form
                className="grid gap-5 mt-6"
                onSubmit={handleUpdatePassword}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <motion.label
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                >
                  <div className='relative'>
                    <motion.p
                      className="!text-md mb-2 font-thin"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.5 }}
                    >
                      Password
                    </motion.p>
                    <motion.input
                      type={resetPassword1 ? "text" : "password"}
                      className="bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none pr-12"
                      placeholder="********"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      required
                      minLength={6}
                      disabled={isLoading}
                      whileFocus={{
                        scale: 1.02,
                        boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
                      }}
                      transition={{ type: "spring", stiffness: 300 }}
                    />
                    <div className="absolute right-3 top-[65px] transform -translate-y-1/2">
                      <button
                        type="button"
                        onClick={() => setResetPassword1(!resetPassword1)}
                        className="text-gray-500 hover:text-gray-700 bg-transparent p-2 rounded-lg"
                      >
                        {resetPassword1 ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>
                </motion.label>

                <motion.label
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                >
                  <div className='relative'>
                    <motion.p
                      className="!text-md mb-2 font-thin"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.6 }}
                    >
                      Confirm Password
                    </motion.p>
                    <motion.input
                      type={resetPassword2 ? "text" : "password"}
                      className="bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none pr-12"
                      placeholder="********"
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      required
                      minLength={6}
                      disabled={isLoading}
                      whileFocus={{
                        scale: 1.02,
                        boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
                      }}
                      transition={{ type: "spring", stiffness: 300 }}
                    />
                    <div className="absolute right-3 top-[65px] transform -translate-y-1/2">
                      <button
                        type="button"
                        onClick={() => setResetPassword2(!resetPassword2)}
                        className="text-gray-500 hover:text-gray-700 bg-transparent p-2 rounded-lg"
                      >
                        {resetPassword2 ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>
                </motion.label>

                <motion.button
                  type="submit"
                  className="btn !w-full mt-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isLoading}
                >
                  {isLoading ? 'Updating...' : 'Update password'}
                </motion.button>
              </motion.form>
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 300 }}
            >
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    delay: 0.3,
                    duration: 0.6
                  }}
                  className="mb-4"
                >
                  {/* Success Icon */}
                  <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <motion.svg
                      className="w-10 h-10 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </motion.svg>
                  </div>
                </motion.div>

                <motion.h2
                  className="text-center font-bold text-2xl"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  Congratulations!
                </motion.h2>

                <motion.p
                  className="text-center mt-4 text-white/80"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  You have successfully completed your password reset.
                </motion.p>

                <motion.div
                  className="text-center mt-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <motion.div
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-block"
                  >
                    <Link href="/" className="btn !w-full px-8 inline-block">
                      Go to home page
                    </Link>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

        )}
