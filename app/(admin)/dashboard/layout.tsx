"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/AuthProvider";
import { Loader2 } from "lucide-react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Hide footer and whatsapp floating button globally if inside admin
    // We achieve this by letting the layout wrap but we don't render them here.
    // However, they are inside RootLayout. We might need a small hack to hide them,
    // or just let them be. The cleanest way is to just let them be, or use a CSS class.
    document.body.classList.add("admin-mode");
    return () => {
      document.body.classList.remove("admin-mode");
    };
  }, []);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login-admin");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F4F6] z-50 relative">
        <Loader2 className="w-8 h-8 animate-spin text-primary-stitch" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F4F6] flex relative z-50">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
