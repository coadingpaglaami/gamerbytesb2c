"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import React, { useState } from "react";
import { BASE_API_URL } from "@/utils/static";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff } from "lucide-react";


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
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
  // const handleChange = (e) => {
  //   const { name, value } = e.target;

  //   // Allow only letters (a-z, A-Z)
  //   const onlyLetters = /^[A-Za-z]*$/;

  //   if (onlyLetters.test(value)) {
  //     setFormData((prev) => ({
  //       ...prev,
  //       [name]: value,
  //     }));

  //     // Clear error when user types valid input
  //     if (errors[name]) {
  //       setErrors((prev) => {
  //         const newErrors = { ...prev };
  //         delete newErrors[name];
  //         return newErrors;
  //       });
  //     }
  //   }
  // };
  // const handleChange = (e) => {
  //   const { name, value } = e.target;

  //   // Allow only letters (a-z, A-Z)
  //   const onlyLetters = /^[A-Za-z]*$/;

  //   if (onlyLetters.test(value)) {
  //     setFormData((prev) => ({
  //       ...prev,
  //       [name]: value,
  //     }));

  //     // Clear error when user types valid input
  //     if (errors[name]) {
  //       setErrors((prev) => {
  //         const newErrors = { ...prev };
  //         delete newErrors[name];
  //         return newErrors;
  //       });
  //     }
  //   }
  // };
  const handleSubmit = async (e) => {

    e.preventDefault();

    // Validate form
    const newErrors = {};

    // Name validation
    if (!formData.name) {
      newErrors.name = ["Name is required"];
    } else {
      const nameErrors = [];
      const name = formData.name.trim();

      // Check for numbers
      if (/\d/.test(name)) {
        nameErrors.push("Name should not contain numbers");
      }

      // Check for special characters (allow only letters, spaces, hyphens, and apostrophes)
      if (/[^a-zA-Z\s\-']/.test(name)) {
        nameErrors.push("Name should not contain special characters or emojis");
      }

      // Check length (reasonable limits)
      if (name.length < 2) {
        nameErrors.push("Name must be at least 2 characters");
      } else if (name.length > 50) {
        nameErrors.push("Name must be less than 50 characters");
      }

      if (nameErrors.length > 0) {
        newErrors.name = nameErrors;
      }
    }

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

      if (formData.password.length < 8) {
        passwordErrors.push("Password must be at least 8 characters");
      }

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

      // Optional: Additional strength checks
      if (!/(?=.*[a-z])/.test(formData.password)) {
        passwordErrors.push("Include at least one lowercase letter");
      }

      if (!/(?=.*[A-Z])/.test(formData.password)) {
        passwordErrors.push("Include at least one uppercase letter");
      }

      if (!/(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?])/.test(formData.password)) {
        passwordErrors.push("Include at least one special character");
      }

      if (passwordErrors.length > 0) {
        newErrors.password = passwordErrors;
      }
    }

    // Confirm password validation
    if (!formData.confirm_password) {
      newErrors.confirm_password = ["Please confirm your password"];
    } else if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = ["Passwords do not match"];
    }

    // Terms validation
    if (!termsAgreed) {
      newErrors.terms = ["You must agree to the terms and conditions"];
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    setErrors({}); // Clear previous errors

    try {
      // Create FormData object
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('password', formData.password);
      formDataToSend.append('confirm_password', formData.confirm_password);

      const response = await fetch(`${BASE_API_URL}api/signup/`, {
        method: "POST",
        // Remove Content-Type header - browser will set it automatically with boundary
        body: formDataToSend,
      });
      const data = await response.json();

      if (!response.ok) {
        // Handle API validation errors
        if (data.email && Array.isArray(data.email)) {
          // Handle email-specific error like "user with this email already exists"
          setErrors(data.email);
          setErrors(data.email);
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

  const handleSocialLogin = async () => {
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
        Create Your Account
      </motion.h2>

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

      <motion.form
        className="grid gap-5 mt-6"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {[
          { name: 'name', type: 'text', placeholder: 'Enter your full name...', label: 'Full Name' },
          { name: 'email', type: 'email', placeholder: 'Enter your email...', label: 'Email' },
          { name: 'password', type: 'password', placeholder: '********', label: 'Password' },
          { name: 'confirm_password', type: 'password', placeholder: '********', label: 'Confirm Password' }
        ].map((field, index) => (
          <motion.label
            key={field.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
          >
            <motion.p
              className="!text-md mb-2 font-thin"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
            >
              {field.label}
            </motion.p>
            <div className="relative">
              <motion.input
                type={
                  field.name === "password"
                    ? (showPassword ? "text" : "password")
                    : field.name === "confirm_password"
                      ? (showConfirmPassword ? "text" : "password")
                      : field.type
                }
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                className={`bg-white p-5 pr-15 rounded-lg w-full text-black focus:outline-none focus:border-none ${errors[field.name] ? "border border-red-500" : ""
                  }`}
                placeholder={field.placeholder}
                whileFocus={{ scale: 1.02, boxShadow: "0 5px 20px rgba(0,0,0,0.1)" }}
                transition={{ type: "spring", stiffness: 300 }}
              />

              {(field.name === "password" || field.name === "confirm_password") && (
                <motion.button
                  type="button"
                  className="absolute inset-y-0 right-4 flex items-center text-gray-500"
                  onClick={() =>
                    field.name === "password"
                      ? setShowPassword(!showPassword)
                      : setShowConfirmPassword(!showConfirmPassword)
                  }
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {field.name === "password" ? (
                    showPassword ? <EyeOff size={20} /> : <Eye size={20} />
                  ) : showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </motion.button>
              )}
            </div>
            
            <AnimatePresence>
              {errors[field.name] && (
                <motion.p
                  className="text-red-500 text-sm mt-1"
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  {errors[field.name][0]}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.label>
        ))}

        <motion.label
          className="flex items-start gap-2 text-sm mt-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.8 }}
        >
          <motion.input
            type="checkbox"
            checked={termsAgreed}
            onChange={(e) => setTermsAgreed(e.target.checked)}
            className="mt-1"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          />
          <span className="text-white/80">
            I agree to the{" "}
            <Link href="/terms" className="underline">
              Terms and Conditions
            </Link>
          </span>
        </motion.label>

        <AnimatePresence>
          {errors.terms && (
            <motion.p
              className="text-red-500 text-sm -mt-3"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              {errors.terms[0]}
            </motion.p>
          )}
        </AnimatePresence>

        <motion.button
          type="submit"
          className="btn !w-full mt-2 flex justify-center items-center"
          disabled={isLoading}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          whileHover={{
            scale: 1.02,
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
          }}
          whileTap={{ scale: 0.98 }}
        >
          {isLoading ? "Loading..." : "Sign Up"}
        </motion.button>
      </motion.form>

      {/* Divider */}
      <motion.div
        className="flex items-center gap-3 my-4"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        <hr className="flex-grow border-white" />
        <span className="text-sm text-white">OR</span>
        <hr className="flex-grow border-white" />
      </motion.div>

      {/* Social Buttons */}
      <motion.div
        onClick={handleSocialLogin}
        className="flex gap-4 justify-center items-center py-4 cursor-pointer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.1 }}
      >
        <motion.div
          className="w-14 h-14 flex items-center justify-center bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Icon icon="flat-color-icons:google" width="35" height="35" />
        </motion.div>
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

      {/* Login link */}
      <motion.p
        className="text-center text-sm"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.4 }}
      >
        Already have an account?{" "}
        <Link href="/login" className="text-green">
          Sign in
        </Link>
      </motion.p>
    </motion.div>
  );
}
