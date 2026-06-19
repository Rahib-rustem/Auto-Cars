import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Səhifə tapılmadı",
};

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center px-4">
      <p className="text-8xl mb-6">🚗</p>
      <h1 className="text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-2">404</h1>
      <p className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-3">Səhifə tapılmadı</p>
      <p className="text-gray-500 dark:text-gray-400 max-w-sm mb-8">
        Axtardığınız səhifə mövcud deyil, silinmiş və ya köçürülmüş ola bilər.
      </p>
      <div className="flex gap-3">
        <Link href="/">
          <Button>Ana Səhifə</Button>
        </Link>
        <Link href="/cars">
          <Button variant="outline">Elanlar</Button>
        </Link>
      </div>
    </div>
  );
}
