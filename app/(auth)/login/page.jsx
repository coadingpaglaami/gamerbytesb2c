"use client";

import { storeTokens } from "@/utils/cookies";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";
import { BASE_API_URL } from "@/utils/static";
import { useUserNotification } from "@/context/UserNotificationContext";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { showMessage } = useUserNotification();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const searchParams = useSearchParams();
  const signupSuccess = searchParams.get("signup") === "success";
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);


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

    // Email validation
    if (!formData.email) {
      newErrors.email = ["Email is required"];
    } else {
      const email = formData.email.trim();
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
        newErrors.email = emailErrors;
      }
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = ["Password is required"];
    } else {
      const passwordErrors = [];

      // Check if password contains only numbers
      if (/^\d+$/.test(formData.password)) {
        passwordErrors.push("Please mix up with characters, numbers and alphabet");
      }
      // Check if password contains only letters
      else if (/^[a-zA-Z]+$/.test(formData.password)) {
        passwordErrors.push("Please mix up with characters, numbers and alphabet");
      }
      // Check for proper mix of character types
      else {
        const hasLetter = /[a-zA-Z]/.test(formData.password);
        const hasNumber = /\d/.test(formData.password);

        if (!hasLetter || !hasNumber) {
          passwordErrors.push("Please mix up with characters, numbers and alphabet");
        }
      }

      if (passwordErrors.length > 0) {
        newErrors.password = passwordErrors;
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    const formdata = new FormData();

    try {
      const response = await fetch(`${BASE_API_URL}api/login/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Handle API validation errors
        if (data) {
          setErrors({ general: data.non_field_errors || data.email || data.password });
        } else {
          setErrors({ general: ["Something went wrong. Please try again."] });
        }

        console.log(errors);
        return;
      }

      // On successful login
      if (data.message === "Login successful") {
        // Save tokens and user data
        setLoginSuccess(true);
        setTimeout(() => {
          storeTokens(
            data.token.access,
            data.token.refresh,
            JSON.stringify(data.user)
          );
          localStorage.setItem("access_token", data.token.access);
          localStorage.setItem("refresh_token", data.token.refresh);
          localStorage.setItem("user", JSON.stringify(data.user));
          localStorage.setItem("isLoggedIn", "true");
          router.push("/");
        }, 2000);
        // Redirect to dashboard or home page
      } else {
        setErrors({ password: data.non_field_errors[0] });
      }
    } catch (error) {
      console.error("Login error:", error);
      setErrors({ general: ["Network error. Please try again."] });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async () => {
    try {
      const res = await fetch(`${BASE_API_URL}api/google/login/`, {
        method: "GET",
      });
      const data = await res.json(); // Make sure to parse JSON
    try {
      const res = await fetch(`${BASE_API_URL}api/google/login/`, {
        method: "GET",
      });
      const data = await res.json(); // Make sure to parse JSON

      if (data.auth_url) {
        // Redirect the browser to Google OAuth URL
        window.location.href = data.auth_url;
      } else {
        showMessage("Something went wrong!", "error");
      }
    } catch (error) {
      console.error(error.message);
      showMessage("Network error. Please try again.", "error");
    }
  };
      if (data.auth_url) {
        // Redirect the browser to Google OAuth URL
        window.location.href = data.auth_url;
      } else {
        showMessage("Something went wrong!", "error");
      }
    } catch (error) {
      console.error(error.message);
      showMessage("Network error. Please try again.", "error");
    }
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.h2
        className="text-center font-bold text-2xl"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        Welcome Back!
      </motion.h2>

      <AnimatePresence>
        {signupSuccess && (
          <motion.div
            className="mt-4 p-3 bg-green-100 text-green-700 rounded"
            initial={{ opacity: 0, scale: 0.9, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -10 }}
            transition={{ type: "spring", stiffness: 500 }}
          >
            Signup successful! Please login with your credentials.
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {loginSuccess && (
          <motion.div
            className="mt-4 p-3 bg-green-100 text-green-700 rounded"
            initial={{ opacity: 0, scale: 0.9, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -10 }}
            transition={{ type: "spring", stiffness: 500 }}
          >
            Login successful! Redirecting to home page...
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {errors.general && (
          <motion.div
            className="mt-4 p-3 bg-red-100 text-red-700 rounded"
            initial={{ opacity: 0, scale: 0.9, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -10 }}
            transition={{ type: "spring", stiffness: 500 }}
          >
            {errors.general[0]}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {router?.query?.signup === "success" && (
          <motion.div
            className="mt-4 p-3 bg-green-100 text-green-700 rounded"
            initial={{ opacity: 0, scale: 0.9, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -10 }}
            transition={{ type: "spring", stiffness: 500 }}
          >
            Signup successful! Please login with your credentials.
          </motion.div>
        )}
      </AnimatePresence>

      <motion.form
        className="grid gap-5 mt-6"
        onSubmit={handleSubmit}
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
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none ${errors.email ? "border border-red-500" : ""
              }`}
            className={`bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none ${errors.email ? "border border-red-500" : ""
              }`}
            placeholder="Enter your email..."
            whileFocus={{
              scale: 1.02,
              boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
            }}
            transition={{ type: "spring", stiffness: 300 }}
          />
          <AnimatePresence>
            {errors.email && (
              <motion.p
                className="text-red-500 text-sm mt-1"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                {errors.email[0]}
              </motion.p>
            )}
          </AnimatePresence>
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
            Password
          </motion.p>
         <div className="relative">
  <motion.input
    type={showPassword ? "text" : "password"}
    name="password"
    value={formData.password}
    onChange={handleChange}
    className={`bg-white p-5 rounded-lg w-full text-black focus:outline-none focus:border-none ${
      errors.password ? "border border-red-500" : ""
    }`}
    placeholder="********"
    whileFocus={{
      scale: 1.02,
      boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
    }}
    transition={{ type: "spring", stiffness: 300 }}
  />
  <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-white rounded-lg pl-2">
    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="text-gray-500 hover:text-gray-700 bg-white py-2 pr-2 rounded-r-lg"
    >
      {showPassword ? (
        <EyeOff className="w-5 h-5" />
      ) : (
        <Eye className="w-5 h-5" />
      )}
    </button>
  </div>
</div>
          <AnimatePresence>
            {errors.password && (
              <motion.p
                className="text-red-500 text-sm mt-1"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                {errors.password[0]}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.label>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          <Link
            href="/forget-password"
            className="text-right text-sm underline"
          >
            Forgot Password?
          </Link>
        </motion.div>

        <motion.button
          type="submit"
          className="btn !w-full mt-2 flex justify-center items-center"
          disabled={isLoading}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          whileHover={{
            scale: 1.02,
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          }}
          whileTap={{ scale: 0.98 }}
        >
          {isLoading ? "Loading..." : "Log in"}
        </motion.button>
      </motion.form>

      {/* Divider */}
      <motion.div
        className="flex items-center gap-3"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <hr className="flex-grow border-white" />
        <span className="text-sm text-white">OR</span>
        <hr className="flex-grow border-white" />
      </motion.div>

      {/* Social Buttons */}
      <motion.div
        className="flex gap-4 justify-center items-center py-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.9 }}
      >
        <motion.button
          onClick={handleSocialLogin}
          className="w-14 h-14 flex items-center justify-center bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Icon icon="flat-color-icons:google" width="35" height="35" />
        </motion.button>
        {/* <motion.div 
        className="w-14 h-14 flex items-center justify-center bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Icon icon="logos:apple" width="35" height="35" />
      </motion.div> */}
      </motion.div>

      {/* Sign up link */}
      <motion.p
        className="text-center text-sm"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.2 }}
      >
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-green">
          Sign up
        </Link>
      </motion.p>
    </motion.div>
  );
}
