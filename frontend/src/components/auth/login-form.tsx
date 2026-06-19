"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/stores/auth.store";

const loginSchema = z.object({
  email: z.string().email("Düzgün e-poçt ünvanı daxil edin"),
  password: z.string().min(6, "Şifrə ən az 6 simvol olmalıdır"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setServerError("");
    try {
      // Mock login — replace with real API call
      await new Promise((r) => setTimeout(r, 800));
      login(
        {
          id: "user-1",
          name: "Demo İstifadəçi",
          email: data.email,
          isDealer: false,
          trustScore: 75,
          totalListings: 3,
          memberSince: "2024-01-01",
          verified: false,
          favorites: [],
        },
        "mock-jwt-token"
      );
      router.push("/");
    } catch {
      setServerError("E-poçt və ya şifrə yanlışdır. Yenidən cəhd edin.");
    }
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {serverError && (
          <div className="rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 px-4 py-3 text-sm text-red-700 dark:text-red-400">
            {serverError}
          </div>
        )}

        <div className="relative">
          <Input
            id="email"
            type="email"
            label="E-poçt"
            placeholder="example@email.com"
            autoComplete="email"
            error={errors.email?.message}
            {...register("email")}
          />
          <Mail className="pointer-events-none absolute right-3 top-[38px] h-4 w-4 text-gray-400" />
        </div>

        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            label="Şifrə"
            placeholder="••••••••"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[38px] p-0.5 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label={showPassword ? "Şifrəni gizlət" : "Şifrəni göstər"}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="h-4 w-4 rounded border-gray-300 accent-blue-600" />
            <span className="text-gray-600 dark:text-gray-400">Məni xatırla</span>
          </label>
          <Link href="/forgot-password" className="text-blue-600 hover:text-blue-700 font-medium">
            Şifrəni unutdum
          </Link>
        </div>

        <Button type="submit" className="w-full h-12 text-base" isLoading={isSubmitting}>
          Daxil ol
        </Button>

        <p className="text-center text-sm text-gray-500">
          Hesabınız yoxdur?{" "}
          <Link href="/register" className="font-semibold text-blue-600 hover:text-blue-700">
            Qeydiyyat
          </Link>
        </p>
      </form>

      <div className="mt-6 relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-100 dark:border-gray-800" />
        </div>
        <div className="relative flex justify-center text-xs text-gray-400">
          <span className="bg-white dark:bg-gray-900 px-3">və ya</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
          <span>🇬</span>
          Google
        </button>
        <button className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
          <span>📘</span>
          Facebook
        </button>
      </div>
    </div>
  );
}
