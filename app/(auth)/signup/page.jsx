import Link from 'next/link';
import { Icon } from '@iconify/react';
import React from 'react';

export default function SignupPage() {
  return (
    <>
      <h2 className="text-center font-bold text-2xl">Create Your Account</h2>

      <form className="grid gap-5 mt-6">
        <label>
          <p className="!text-md mb-2 font-thin">Full Name</p>
          <input
            type="text"
            className="bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none"
            placeholder="Enter your full name..."
          />
        </label>

        <label>
          <p className="!text-md mb-2 font-thin">Email</p>
          <input
            type="email"
            className="bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none"
            placeholder="Enter your email..."
          />
        </label>

        <label>
          <p className="!text-md mb-2 font-thin">Password</p>
          <input
            type="password"
            className="bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none"
            placeholder="********"
          />
        </label>

        <label className="flex items-start gap-2 text-sm mt-2">
          <input type="checkbox" className="mt-1" />
          <span className="text-white/80">
            I agree to the{' '}
            <Link href="/terms" className="underline">
              Terms and Conditions
            </Link>
          </span>
        </label>

        <button className="btn !w-full mt-2">Sign Up</button>
      </form>

      {/* Divider */}
      <div className="flex items-center gap-3 my-4">
        <hr className="flex-grow border-white" />
        <span className="text-sm text-white">OR</span>
        <hr className="flex-grow border-white" />
      </div>

      {/* Social Buttons */}
      <div className="flex gap-4 justify-center items-center py-4">
        <div className="w-14 h-14 flex items-center justify-center bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
          <Icon icon="flat-color-icons:google" width="35" height="35" />
        </div>
        <div className="w-14 h-14 flex items-center justify-center bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
          <Icon icon="logos:apple" width="35" height="35" />
        </div>
      </div>

      {/* Login link */}
      <p className="text-center text-sm">
        Already have an account?{' '}
        <Link href="/login" className="text-green">
          Sign in
        </Link>
      </p>
    </>
  );
}