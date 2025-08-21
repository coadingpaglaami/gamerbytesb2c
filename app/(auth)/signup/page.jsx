"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import React, { useState } from "react";
import { BASE_API_URL } from "@/utils/static";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirm_password: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [termsAgreed, setTermsAgreed] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const newErrors = {};

    if (!formData.name) {
      newErrors.name = ["Name is required"];
    }

    if (!formData.email) {
      newErrors.email = ["Email is required"];
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = ["Email is invalid"];
    }

    if (!formData.password) {
      newErrors.password = ["Password is required"];
    } else if (formData.password.length < 6) {
      newErrors.password = ["Password must be at least 6 characters"];
    }

    if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = ["Passwords do not match"];
    }

    if (!termsAgreed) {
      newErrors.terms = ["You must agree to the terms and conditions"];
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    window.location.href = "/login?signup=success";

    setIsLoading(true);
    setErrors({}); // Clear previous errors

    try {
      const response = await fetch(`${BASE_API_URL}api/signup/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          confirm_password: formData.confirm_password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Handle API validation errors
        if (data.email && Array.isArray(data.email)) {
          // Handle email-specific error like "user with this email already exists"
          setErrors(data);
        } else if (data.errors) {
          // Handle other field validation errors
          setErrors(data.errors);
        } else {
          // Handle generic error message
          setErrors({
            general: [
              data.message || "Something went wrong. Please try again.",
            ],
          });
        }
        return;
      }

      // On successful signup
      if (data.message === "User created successfully") {
        router.push("/login?signup=success");
      }
    } catch (error) {
      console.error("Signup error:", error);
      setErrors({
        general: ["An unexpected error occurred. Please try again."],
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h2 className="text-center font-bold text-2xl">Create Your Account</h2>

      {errors.general && (
        <div className="mt-4 p-3 bg-red-100 text-red-700 rounded">
          {errors.general[0]}
        </div>
      )}

      <form className="grid gap-5 mt-6" onSubmit={handleSubmit}>
        <label>
          <p className="!text-md mb-2 font-thin">Full Name</p>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none ${
              errors.name ? "border border-red-500" : ""
            }`}
            placeholder="Enter your full name..."
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name[0]}</p>
          )}
        </label>

        <label>
          <p className="!text-md mb-2 font-thin">Email</p>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none ${
              errors.email ? "border border-red-500" : ""
            }`}
            placeholder="Enter your email..."
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email[0]}</p>
          )}
        </label>

        <label>
          <p className="!text-md mb-2 font-thin">Password</p>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={`bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none ${
              errors.password ? "border border-red-500" : ""
            }`}
            placeholder="********"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password[0]}</p>
          )}
        </label>

        <label>
          <p className="!text-md mb-2 font-thin">Confirm Password</p>
          <input
            type="password"
            name="confirm_password"
            value={formData.confirm_password}
            onChange={handleChange}
            className={`bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none ${
              errors.confirm_password ? "border border-red-500" : ""
            }`}
            placeholder="********"
          />
          {errors.confirm_password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.confirm_password[0]}
            </p>
          )}
        </label>

        <label className="flex items-start gap-2 text-sm mt-2">
          <input
            type="checkbox"
            checked={termsAgreed}
            onChange={(e) => setTermsAgreed(e.target.checked)}
            className="mt-1"
          />
          <span className="text-white/80">
            I agree to the{" "}
            <Link href="/terms" className="underline">
              Terms and Conditions
            </Link>
          </span>
        </label>
        {errors.terms && (
          <p className="text-red-500 text-sm -mt-3">{errors.terms[0]}</p>
        )}

        <button
          type="submit"
          className="btn !w-full mt-2 flex justify-center items-center"
          disabled={isLoading}
        >
          {isLoading ? "Loading..." : "Sign Up"}
        </button>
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
        Already have an account?{" "}
        <Link href="/login" className="text-green">
          Sign in
        </Link>
      </p>
    </>
  );
}
