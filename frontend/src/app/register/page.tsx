import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Qeydiyyat",
  description: "AutoBazar.az-da pulsuz qeydiyyatdan keçin.",
  robots: { index: false },
};

export default function RegisterPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Hesab yarat</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Pulsuz qeydiyyatdan keçin
          </p>
        </div>
        <RegisterForm />
      </div>
    </div>
  );
}
