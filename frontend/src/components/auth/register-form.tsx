"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/stores/auth.store";

const registerSchema = z.object({
  name: z.string().min(2, "Ad ən az 2 simvol olmalıdır"),
  email: z.string().email("Düzgün e-poçt ünvanı daxil edin"),
  phone: z.string().optional(),
  password: z.string().min(8, "Şifrə ən az 8 simvol olmalıdır"),
  confirmPassword: z.string(),
  isDealer: z.boolean(),
  terms: z.literal(true, { message: "Şərtləri qəbul etməlisiniz" }),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Şifrələr uyğun gəlmir",
  path: ["confirmPassword"],
});

type RegisterFormData = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { isDealer: false },
  });

  const onSubmit = async (data: RegisterFormData) => {
    await new Promise((r) => setTimeout(r, 1000));
    login(
      {
        id: "user-new",
        name: data.name,
        email: data.email,
        phone: data.phone,
        isDealer: data.isDealer,
        trustScore: 50,
        totalListings: 0,
        memberSince: new Date().toISOString(),
        verified: false,
        favorites: [],
      },
      "mock-token-new"
    );
    router.push("/");
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <Input
          id="name"
          label="Ad Soyad"
          placeholder="Rauf Əliyev"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name")}
        />

        <Input
          id="email"
          type="email"
          label="E-poçt"
          placeholder="example@email.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />

        <Input
          id="phone"
          type="tel"
          label="Telefon (istəyə görə)"
          placeholder="+994 50 000 00 00"
          autoComplete="tel"
          error={errors.phone?.message}
          hint="Alıcılar sizinlə əlaqə saxlamaq üçün istifadə edəcək"
          {...register("phone")}
        />

        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            label="Şifrə"
            placeholder="Ən az 8 simvol"
            autoComplete="new-password"
            error={errors.password?.message}
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[38px] p-0.5 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <Input
          id="confirmPassword"
          type="password"
          label="Şifrəni təsdiqlə"
          placeholder="Şifrəni yenidən daxil et"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-blue-600"
            {...register("isDealer")}
          />
          <div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Avtomobil salonu / dilersəm</span>
            <p className="text-xs text-gray-400">Dealer hesabı ilə daha çox elan yerləşdirə bilərsiniz</p>
          </div>
        </label>

        <label className="flex items-start gap-2 cursor-pointer">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-blue-600"
            {...register("terms")}
          />
          <span className="text-sm text-gray-600 dark:text-gray-400">
            <Link href="/terms" className="text-blue-600 hover:underline font-medium">İstifadə şərtlərini</Link>{" "}
            və{" "}
            <Link href="/privacy" className="text-blue-600 hover:underline font-medium">məxfilik siyasətini</Link>{" "}
            qəbul edirəm
          </span>
        </label>
        {errors.terms && <p className="text-xs text-red-500">{errors.terms.message}</p>}

        <Button type="submit" className="w-full h-12 text-base" isLoading={isSubmitting}>
          Qeydiyyatdan keç
        </Button>

        <p className="text-center text-sm text-gray-500">
          Artıq hesabınız var?{" "}
          <Link href="/login" className="font-semibold text-blue-600 hover:text-blue-700">
            Daxil ol
          </Link>
        </p>
      </form>
    </div>
  );
}
