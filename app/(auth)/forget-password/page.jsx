'use client'

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';

export default function page() {
    const [step, setStep] = useState('email');

    // Form states
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Placeholder backend calls
    const sendOtp = async (email) => {
        // TODO: integrate backend send OTP here
        console.log('Sending OTP to:', email);
        return true;
    };

    const verifyOtp = async (email, otp) => {
        // TODO: integrate backend OTP verification here
        console.log('Verifying OTP:', otp, 'for', email);
        // Simulate failure if otp !== '72280' (example correct code)
        return otp === '12345';
    };

    const updatePassword = async (email, newPassword) => {
        // TODO: integrate backend password reset here
        console.log('Updating password for:', email);
        return true;
    };

    // Handlers
    const handleSendOtp = async (e) => {
        e.preventDefault();
        const success = await sendOtp(email);
        if (success) {
            setStep('verify');
            setOtp('');
            setOtpError('');
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        const isValid = await verifyOtp(email, otp);
        if (isValid) {
            setStep('reset');
            setOtpError('');
        } else {
            setOtpError('Invalid code!');
        }
    };

    const handleUpdatePassword = async (e) => {
        e.preventDefault();
        const success = await updatePassword(email, password);
        if (success) {
            setStep('success');
        }
    };

    const resendOtp = async () => {
        await sendOtp(email);
        setOtpError('');
    };

    // For countdown timer
    const [counter, setCounter] = useState(30);
    const timerRef = useRef(null);

    useEffect(() => {
        // Start countdown on mount
        timerRef.current = setInterval(() => {
            setCounter(prev => {
                if (prev <= 1) {
                    if (timerRef.current) clearInterval(timerRef.current);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    // Handle input change for individual digits
    const inputsRef = useRef([]);

    const handleChange = (e, idx) => {
        const val = e.target.value;
        if (/^\d?$/.test(val)) {
            // Update otp string at idx
            let otpArr = otp.split('');
            otpArr[idx] = val;
            setOtp(otpArr.join('').padEnd(5, ''));
            // Move focus to next input if digit entered
            if (val && idx < 4) {
                inputsRef.current[idx + 1]?.focus();
            }
        }
    };

    const handleKeyDown = (e, idx) => {
        if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
            // Move focus to previous input if current is empty and backspace pressed
            inputsRef.current[idx - 1]?.focus();
        }
    };

    // Create array for 5 digits
    const digits = otp.padEnd(5, ' ').split('');
    console.log(digits)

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
            >
              Get OTP
            </motion.button>
          </motion.form>
        </motion.div>
      )}

      {step === 'verify' && (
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
                  className={`w-12 h-14 text-center !text-[white] text-xl font-mono rounded-lg border-2
                    ${digit !== ' ' ? 'border-green-500' : 'border-white/30'}
                    focus:outline-none focus:border-green-600 transition`}
                  autoFocus={i === 0}
                  required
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
              disabled={otp.length !== 5} 
              className={`${otp.length !== 5 ? "auth-btn-disable btn rounded-lg !w-full disabled:cursor-not-allowed" : "btn !w-full mb-3"}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.1 }}
              whileHover={otp.length === 5 ? { 
                scale: 1.02,
                boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
              } : {}}
              whileTap={otp.length === 5 ? { scale: 0.98 } : {}}
            >
              Verify Code
            </motion.button>
          </motion.form>

          <motion.button
            disabled={counter > 0}
            onClick={() => {
              resendOtp();
              setCounter(30);
              if (timerRef.current) clearInterval(timerRef.current);
              timerRef.current = setInterval(() => {
                setCounter(prev => {
                  if (prev <= 1) {
                    if (timerRef.current) clearInterval(timerRef.current);
                    return 0;
                  }
                  return prev - 1;
                });
              }, 1000);
            }}
            className={`${counter > 0 ? "btn-secondary disabled:opacity-50 !w-full disabled:cursor-not-allowed" : "btn !w-full"}`}
            type="button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            whileHover={counter === 0 ? { 
              scale: 1.02,
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
            } : {}}
            whileTap={counter === 0 ? { scale: 0.98 } : {}}
          >
            <motion.span
              key={counter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {counter > 0 ? `Resend code (${counter}s)` : 'Resend code'}
            </motion.span>
          </motion.button>
        </motion.div>
      )}

      {step === 'reset' && (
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
              <motion.p 
                className="!text-md mb-2 font-thin"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.5 }}
              >
                Password
              </motion.p>
              <motion.input
                type="password"
                className="bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none"
                placeholder="********"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                minLength={6}
                whileFocus={{ 
                  scale: 1.02, 
                  boxShadow: "0 5px 20px rgba(0,0,0,0.1)" 
                }}
                transition={{ type: "spring", stiffness: 300 }}
              />
            </motion.label>

            <motion.label
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <motion.p 
                className="!text-md mb-2 font-thin"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.6 }}
              >
                Confirm Password
              </motion.p>
              <motion.input
                type="password"
                className="bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none"
                placeholder="********"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                required
                minLength={6}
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
              transition={{ duration: 0.5, delay: 0.7 }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
              }}
              whileTap={{ scale: 0.98 }}
            >
              Update password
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
    );
}
