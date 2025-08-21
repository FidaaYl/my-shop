// components/auth/LoginForm.jsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/lib/validations/auth.schemas";
import { authService } from "@/lib/services/auth.service";
import { Input } from "@/components/common/Input";
import { Button } from "@/components/common/Button";

export default function LoginForm() {
  const router = useRouter();
  const [formError, setFormError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setFormError("");
    const result = await authService.signIn(data);

    if (result.success) {
      // On successful login, Next.js will re-evaluate its server components.
      // We can force a refresh to update the header, or redirect.
      // Redirecting to the dashboard is a common pattern.
      router.push("/dashboard/account"); // Or router.refresh() to stay on the page
    } else {
      setFormError(result.error.message || "Invalid email or password.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {formError && (
        <p className="text-sm text-red-500 text-center">{formError}</p>
      )}

      <Input
        id="email"
        label="Email Address"
        type="email"
        autoComplete="email"
        {...register("email")}
        error={errors.email}
      />
      <Input
        id="password"
        label="Password"
        type="password"
        autoComplete="current-password"
        {...register("password")}
        error={errors.password}
      />

      <Button type="submit" className="w-full" loading={isSubmitting} size="lg">
        {isSubmitting ? "Signing In..." : "Sign In"}
      </Button>
    </form>
  );
}
