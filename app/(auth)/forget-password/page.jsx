'use client'

import Link from 'next/link';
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
        <>
            {step === 'email' && (
                <>
                    <h2 className="text-center font-bold text-2xl">Forget Password</h2>

                    <form className="grid gap-5 mt-6" onSubmit={handleSendOtp}>
                        <label>
                            <p className="!text-md mb-2 font-thin">Email</p>
                            <input
                                type="email"
                                className="bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none"
                                placeholder="Enter your email..."
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required
                            />
                        </label>

                        <button type="submit" className="btn !w-full mt-2">
                            Get OTP
                        </button>
                    </form>
                </>
            )}

            {step === 'verify' && (
                <>
                    <h2 className="text-center font-bold text-2xl">Verify Identity</h2>
                    <p className="text-center mt-2 mb-6 text-white/70">
                        Please input the verification code sent to your email <br />
                        <span className="font-semibold text-green">{email}</span>
                    </p>

                    <form className="grid gap-5" onSubmit={handleVerifyOtp}>
                        <div className="flex justify-center gap-3 mb-2">
                            {digits.map((digit, i) => (
                                <input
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
                                />
                            ))}
                        </div>

                        {otpError && <p className="text-red-500 text-center text-sm mb-3">{otpError}</p>}

                        <button type="submit" disabled={otp.length !== 5} className={`${otp.length !== 5 ? "auth-btn-disable btn rounded-lg !w-full disabled:cursor-not-allowed" : "btn !w-full mb-3"}`}>
                            Verify Code
                        </button>
                    </form>

                    <button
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
                    >
                        {counter > 0 ? `Resend code (${counter}s)` : 'Resend code'}
                    </button>
                </>
            )}

            {step === 'reset' && (
                <>
                    <h2 className="text-center font-bold text-2xl">Reset Password</h2>

                    <form className="grid gap-5 mt-6" onSubmit={handleUpdatePassword}>
                        <label>
                            <p className="!text-md mb-2 font-thin">Password</p>
                            <input
                                type="password"
                                className="bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none"
                                placeholder="********"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                                minLength={6}
                            />
                        </label>
                        <label>
                            <p className="!text-md mb-2 font-thin">Confirm Password</p>
                            <input
                                type="password"
                                className="bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none"
                                placeholder="********"
                                value={confirmPassword}
                                onChange={e => setConfirmPassword(e.target.value)}
                                required
                                minLength={6}
                            />
                        </label>

                        <button type="submit" className="btn !w-full mt-2">
                            Update password
                        </button>
                    </form>

                </>
            )}

            {step === 'success' && (
                <>
                    <h2 className="text-center font-bold text-2xl">Congratulations!</h2>
                    <p className="text-center mt-4 text-white/80">
                        You have successfully completed your password reset.
                    </p>

                    <div className="text-center mt-8">
                        <Link href="/" className="btn !w-full px-8">
                            Go to home page
                        </Link>
                    </div>
                </>
            )}
        </>
    );
}
