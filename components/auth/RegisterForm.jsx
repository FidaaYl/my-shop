// components/auth/RegisterForm.jsx
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "@/lib/validations/auth.schemas";
import { authService } from "@/lib/services/auth.service";
import { Input } from "@/components/common/Input"; // Assuming ui -> common
import { Button } from "@/components/common/Button"; // Assuming ui -> common

export default function RegisterForm() {
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {formError && (
        <p className="text-sm text-red-500 text-center">{formError}</p>
      )}
      {formSuccess && (
        <p className="text-sm text-green-500 text-center">{formSuccess}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          id="firstName"
          label="First Name"
          type="text"
          {...register("firstName")}
          error={errors.firstName}
        />
        <Input
          id="lastName"
          label="Last Name"
          type="text"
          {...register("lastName")}
          error={errors.lastName}
        />
      </div>
      <Input
        id="email"
        label="Email Address"
        type="email"
        {...register("email")}
        error={errors.email}
      />
      <Input
        id="password"
        label="Password"
        type="password"
        {...register("password")}
        error={errors.password}
      />
      <Input
        id="confirmPassword"
        label="Confirm Password"
        type="password"
        {...register("confirmPassword")}
        error={errors.confirmPassword}
      />

      <Button type="submit" className="w-full" loading={isSubmitting} size="lg">
        {isSubmitting ? "Creating Account..." : "Create Account"}
      </Button>
    </form>
  );
}
