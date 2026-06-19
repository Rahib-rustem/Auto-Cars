import type { Metadata } from "next";
import { CreateCarForm } from "@/components/cars/create-car-form";

export const metadata: Metadata = {
  title: "Elan Yerləşdir",
  description: "Avtomobilinizi pulsuz satışa çıxarın. 2 dəqiqədə elan yerləşdirin.",
  robots: { index: false },
};

export default function CreateCarPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-950 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Elan Yerləşdir</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Avtomobilinizi satışa çıxarın — pulsuz, tez, rahat
          </p>
        </div>
        <CreateCarForm />
      </div>
    </div>
  );
}
