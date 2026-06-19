import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Giriş",
  description: "AutoBazar.az hesabınıza daxil olun.",
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Xoş gəldiniz</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Hesabınıza daxil olun
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
