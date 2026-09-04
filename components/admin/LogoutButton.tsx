"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <button
      onClick={handleLogout}
      className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-full text-red-500 shadow-[0px_0px_0px_1px_rgba(239,68,68,0.2)] hover:shadow-[0px_0px_0px_1px_rgba(239,68,68,0.4)] transition-shadow"
    >
      <LogOut className="w-3.5 h-3.5" />
      خروج
    </button>
  );
}
