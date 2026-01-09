"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface LoadingScreenProps {
  message?: string;
}

export default function LoadingScreen({}: LoadingScreenProps) {
  const router = useRouter();

  useEffect(() => {
    const loadingInterval = setInterval(() => {
      router.replace("/sign-in");
    }, 1500);

    return () => clearInterval(loadingInterval);
  }, [router]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-50 dark:bg-slate-950">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50/30 to-slate-50 dark:from-slate-950 dark:via-blue-950/20 dark:to-slate-950" />

      {/* Gradient orbs */}
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-br from-blue-400/20 to-indigo-400/20 blur-3xl animate-pulse" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-br from-violet-400/20 to-purple-400/20 blur-3xl animate-pulse" />

      <div className="relative flex flex-col items-center gap-6 animate-fade-in">
        {/* Logo with pulse animation */}
        <div className="relative">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 blur-xl opacity-50 animate-pulse" />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-2xl shadow-blue-500/25">
            <span className="text-2xl font-bold text-white">T</span>
          </div>
        </div>

        {/* Spinner */}
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 rounded-full border-4 border-slate-200 dark:border-slate-800" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 dark:border-t-blue-500 animate-spin" />
        </div>
      </div>
    </div>
  );
}
