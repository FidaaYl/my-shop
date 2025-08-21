// components/auth/RegisterForm.jsx
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "@/lib/validations/auth.schemas";
import { authService } from "@/lib/services/auth.service";
import { Button } from "@/components/common/Button";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiAlertCircle,
  FiCheckCircle,
} from "react-icons/fi";

export default function RegisterForm() {
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    setFormError("");
    setFormSuccess("");
    const result = await authService.signUp(data);

    if (result.success) {
      setFormSuccess(
        "Success! Please check your email to confirm your account."
      );
    } else {
      setFormError(result.error.message || "An unexpected error occurred.");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Error Alert */}
        {formError && (
          <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
            <FiAlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
            <p className="text-sm text-red-700 dark:text-red-400">
              {formError}
            </p>
          </div>
        )}

        {/* Success Alert */}
        {formSuccess && (
          <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
            <FiCheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
            <p className="text-sm text-green-700 dark:text-green-400">
              {formSuccess}
            </p>
          </div>
        )}

        {/* Name Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* First Name */}
          <div className="space-y-2">
            <label
              htmlFor="firstName"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              First Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiUser className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="firstName"
                type="text"
                {...register("firstName")}
                className={`
                  block w-full pl-10 pr-3 py-3 border rounded-xl bg-white dark:bg-gray-800 
                  text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
                  focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200
                  ${
                    errors.firstName
                      ? "border-red-300 dark:border-red-600 bg-red-50 dark:bg-red-900/10"
                      : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
                  }
                `}
                placeholder="First name"
              />
            </div>
            {errors.firstName && (
              <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                <FiAlertCircle className="h-4 w-4" />
                {errors.firstName.message}
              </p>
            )}
          </div>

          {/* Last Name */}
          <div className="space-y-2">
            <label
              htmlFor="lastName"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Last Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiUser className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="lastName"
                type="text"
                {...register("lastName")}
                className={`
                  block w-full pl-10 pr-3 py-3 border rounded-xl bg-white dark:bg-gray-800 
                  text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
                  focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200
                  ${
                    errors.lastName
                      ? "border-red-300 dark:border-red-600 bg-red-50 dark:bg-red-900/10"
                      : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
                  }
                `}
                placeholder="Last name"
              />
            </div>
            {errors.lastName && (
              <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                <FiAlertCircle className="h-4 w-4" />
                {errors.lastName.message}
              </p>
            )}
          </div>
        </div>

        {/* Email Field */}
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Email Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <FiMail className="h-5 w-5 text-gray-400" />
            </div>
            <input
              id="email"
              type="email"
              {...register("email")}
              className={`
                block w-full pl-12 pr-4 py-3 border rounded-xl bg-white dark:bg-gray-800 
                text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
                focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200
                ${
                  errors.email
                    ? "border-red-300 dark:border-red-600 bg-red-50 dark:bg-red-900/10"
                    : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
                }
              `}
              placeholder="Enter your email"
            />
          </div>
          {errors.email && (
            <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
              <FiAlertCircle className="h-4 w-4" />
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-2">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <FiLock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              {...register("password")}
              className={`
                block w-full pl-12 pr-12 py-3 border rounded-xl bg-white dark:bg-gray-800 
                text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
                focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200
                ${
                  errors.password
                    ? "border-red-300 dark:border-red-600 bg-red-50 dark:bg-red-900/10"
                    : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
                }
              `}
              placeholder="Create a password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              {showPassword ? (
                <FiEyeOff className="h-5 w-5" />
              ) : (
                <FiEye className="h-5 w-5" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
              <FiAlertCircle className="h-4 w-4" />
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm Password Field */}
        <div className="space-y-2">
          <label
            htmlFor="confirmPassword"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Confirm Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <FiLock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              {...register("confirmPassword")}
              className={`
                block w-full pl-12 pr-12 py-3 border rounded-xl bg-white dark:bg-gray-800 
                text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
                focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200
                ${
                  errors.confirmPassword
                    ? "border-red-300 dark:border-red-600 bg-red-50 dark:bg-red-900/10"
                    : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
                }
              `}
              placeholder="Confirm your password"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              {showConfirmPassword ? (
                <FiEyeOff className="h-5 w-5" />
              ) : (
                <FiEye className="h-5 w-5" />
              )}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
              <FiAlertCircle className="h-4 w-4" />
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white py-3 rounded-xl font-medium text-lg transition-colors"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Creating Account...
            </div>
          ) : (
            "Create Account"
          )}
        </Button>
      </form>
    </div>
  );
}
