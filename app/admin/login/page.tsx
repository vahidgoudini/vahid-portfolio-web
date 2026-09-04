"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "../../../components/ui/button";
import { Loader2, Lock, Mail, Settings } from "lucide-react";
import { useLanguage } from "../../../components/context/LanguageContext";
import { RetroGrid } from "../../../components/ui/RetroGrid";
import { motion } from "framer-motion";

export default function LoginPage() {
  const { lang } = useLanguage();
  const isFa = lang === 'fa';
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || (isFa ? "خطا در ورود" : "Login failed"));
      setLoading(false);
    } else {
      router.push("/admin");
      router.refresh();
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-white dark:bg-[#0a0a0a]">
      <RetroGrid />

      <div className="relative z-10 w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="p-8 rounded-2xl bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]"
        >
          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 rounded-full bg-vercel-black dark:bg-vercel-white flex items-center justify-center mb-4">
              <Settings className="w-6 h-6 text-white dark:text-black" />
            </div>
            <h1 className="text-2xl font-semibold text-vercel-black dark:text-vercel-white">
              {isFa ? "پنل مدیریت" : "Admin Panel"}
            </h1>
            <p className="text-sm text-neutral-500 mt-1">
              {isFa ? "برای دسترسی به داشبورد وارد شوید." : "Sign in to access your dashboard."}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <Mail className="absolute top-1/2 -translate-y-1/2 right-3 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full py-3 pr-10 pl-4 text-sm rounded-lg bg-transparent shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] text-vercel-black dark:text-vercel-white outline-none focus:ring-2 focus:ring-vercel-develop transition-all"
                placeholder={isFa ? "نام کاربری" : "Username"}
              />
            </div>

            <div className="relative">
              <Lock className="absolute top-1/2 -translate-y-1/2 right-3 w-4 h-4 text-neutral-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full py-3 pr-10 pl-4 text-sm rounded-lg bg-transparent shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] text-vercel-black dark:text-vercel-white outline-none focus:ring-2 focus:ring-vercel-develop transition-all"
                placeholder={isFa ? "رمز عبور" : "Password"}
              />
            </div>

            {error && <p className="text-xs text-red-500 text-center">{error}</p>}

            <Button type="submit" variant="primary" className="w-full mt-4" disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : isFa ? "ورود به داشبورد" : "Sign In"}
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
