import type { Metadata } from "next";
import { ProfileView } from "@/components/auth/profile-view";

export const metadata: Metadata = {
  title: "Profilim",
  description: "Hesab məlumatlarınız və elanlarınız.",
  robots: { index: false },
};

export default function ProfilePage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-950 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <ProfileView />
      </div>
    </div>
  );
}
