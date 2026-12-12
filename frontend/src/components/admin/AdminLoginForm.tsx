"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Lock, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";

const loginSchema = z.object({
  email: z.string().email("Enter a valid admin email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function AdminLoginForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginFormValues) => {
    setServerError(null);
    try {
      // NestJS sets the HttpOnly cookie in the Set-Cookie response header
      await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify(values),
      });

      router.push("/admin");
      router.refresh();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Invalid email or password"
      );
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-[#E2D6C3] bg-white p-6 shadow-sm md:p-8">
      <div className="mb-6 flex flex-col items-center text-center">
        <Image
          src="/images/logo-iskcon.png"
          alt="ISKCON Mahendranagar"
          width={48}
          height={48}
          className="mb-3 h-12 w-12 object-contain"
        />
        <h1 className="font-serif text-2xl font-bold text-[#2C221E]">
          Temple Admin Portal
        </h1>
        <p className="mt-1 text-xs text-muted-foreground">
          Sign in to manage Daily Darshan, Events &amp; Seva Records
        </p>
      </div>

      {serverError && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-[#2C221E]">
            Admin Email
          </label>
          <input
            type="email"
            {...register("email")}
            placeholder="admin@iskconmahendranagar.org"
            className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#2C221E]">
            Password
          </label>
          <input
            type="password"
            {...register("password")}
            placeholder="••••••••"
            className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
          />
          {errors.password && (
            <p className="mt-1 text-xs text-destructive">{errors.password.message}</p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-10 w-full bg-[#E06D1B] text-white hover:bg-[#c95e14]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              <Lock className="mr-2 h-4 w-4" />
              Sign In to Dashboard
            </>
          )}
        </Button>
      </form>
    </div>
  );
}