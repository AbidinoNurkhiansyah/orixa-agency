"use client";

import { ProfileForm } from "@/features/profile/profile-form";

export default function ProfilePage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex">
        <div>
          <h1 className="text-3xl font-black tracking-tight">
            Pengaturan Profil
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            Kelola informasi bisnis dan profil akun Anda sebagai Agency
          </p>
        </div>
      </div>

      <ProfileForm />
    </div>
  );
}
