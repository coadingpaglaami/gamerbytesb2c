"use client";

import { storeTokens } from "@/utils/cookies";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const searchParams = useSearchParams();
  const signupSuccess = searchParams.get("signup") === "success";
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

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

    if (!formData.email) {
      newErrors.email = ["Email is required"];
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = ["Email is invalid"];
    }

    if (!formData.password) {
      newErrors.password = ["Password is required"];
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      // Simulate successful login
      setLoginSuccess(true);

      // Create mock user data
      const mockUser = {
        id: 1,
        name: "Demo User",
        email: formData.email,
        avatar: "/avater.webp",
      };

      // Store mock data in localStorage
      localStorage.setItem("access_token", "mock_access_token");
      localStorage.setItem("refresh_token", "mock_refresh_token");
      localStorage.setItem("user", JSON.stringify(mockUser));
      localStorage.setItem("isLoggedIn", "true");

      setTimeout(() => {
        router.push("/");
      }, 1500);

      setIsLoading(false);
    }, 1000);
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   // Validate form
  //   const newErrors = {};

  //   if (!formData.email) {
  //     newErrors.email = ['Email is required'];
  //   } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
  //     newErrors.email = ['Email is invalid'];
  //   }

  //   if (!formData.password) {
  //     newErrors.password = ['Password is required'];
  //   }

  //   if (Object.keys(newErrors).length > 0) {
  //     setErrors(newErrors);
  //     return;
  //   }

  //   setIsLoading(true);

  //   const formdata = new FormData();

  //   try {
  //     const response = await fetch(`${BASE_API_URL}api/login/`, {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //       body: JSON.stringify({
  //         email: formData.email,
  //         password: formData.password
  //       })
  //     });

  //     const data = await response.json();

  //     if (!response.ok) {
  //       // Handle API validation errors
  //       if (data) {
  //         setErrors(data);
  //       } else {
  //         setErrors({ general: ['Something went wrong. Please try again.'] });
  //       }
  //       return;
  //     }

  //     // On successful login
  //     if (data.message === "Login successful") {
  //       // Save tokens and user data
  //       setLoginSuccess(true);
  //       setTimeout(() => {
  //         storeTokens(data.token.access, data.token.refresh);
  //         localStorage.setItem('access_token', data.token.access);
  //         localStorage.setItem('refresh_token', data.token.refresh);
  //         localStorage.setItem('user', JSON.stringify(data.user));
  //         router.push('/');
  //       }, 2000);
  //       // Redirect to dashboard or home page
  //     }
  //   } catch (error) {
  //     console.error('Login error:', error);
  //     setErrors({ general: ['Network error. Please try again.'] });
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  return (
    <>
      <h2 className="text-center font-bold text-2xl">Welcome Back!</h2>
      {signupSuccess && (
        <div className="mt-4 p-3 bg-green-100 text-green-700 rounded">
          Signup successful! Please login with your credentials.
        </div>
      )}
      {loginSuccess && (
        <div className="mt-4 p-3 bg-green-100 text-green-700 rounded">
          Login successful! Redirecting to home page...
        </div>
      )}

      {/* Display general error message if exists */}
      {errors.general && (
        <div className="mt-4 p-3 bg-red-100 text-red-700 rounded">
          {errors.general[0]}
        </div>
      )}

      {router?.query?.signup === "success" && (
        <div className="mt-4 p-3 bg-green-100 text-green-700 rounded">
          Signup successful! Please login with your credentials.
        </div>
      )}

      <form className="grid gap-5 mt-6" onSubmit={handleSubmit}>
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

        <Link href="/forget-password" className="text-right text-sm underline">
          Forgot Password?
        </Link>

        <button
          type="submit"
          className="btn !w-full mt-2 flex justify-center items-center"
          disabled={isLoading}
        >
          {isLoading ? "Loading..." : "Log in"}
        </button>
      </form>

      {/* Divider */}
      <div className="flex items-center gap-3">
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

      {/* Sign up link */}
      <p className="text-center text-sm">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-green">
          Sign up
        </Link>
      </p>
    </>
  );
}
