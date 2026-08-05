"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { Users, ImageIcon, Settings, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { user } = useAuth();

  const stats = [
    { name: "Inspirasi Interior", value: "Kelola", icon: ImageIcon, href: "/dashboard/inspirations", color: "text-blue-600", bg: "bg-blue-100" },
    { name: "Pengaturan Website", value: "Ubah", icon: Settings, href: "/dashboard/settings", color: "text-purple-600", bg: "bg-purple-100" },
    { name: "Total Pengunjung", value: "Akan Datang", icon: Users, href: "#", color: "text-green-600", bg: "bg-green-100" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-display-lg text-primary-stitch">Selamat Datang, Admin</h1>
        <p className="text-on-surface-variant font-body-md mt-2">
          Anda login sebagai <span className="font-semibold">{user?.email}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white p-6 rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col justify-between">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${stat.bg}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
              <div>
                <h3 className="text-on-surface-variant text-sm font-label-caps uppercase tracking-wider mb-1">{stat.name}</h3>
                <div className="flex items-center justify-between">
                  <p className="text-2xl font-semibold text-primary-stitch">{stat.value}</p>
                  {stat.href !== "#" && (
                    <Link href={stat.href} className="text-sm font-medium text-tertiary flex items-center gap-1 hover:underline">
                      Buka <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-outline-variant/30">
        <h2 className="text-xl font-display-lg text-primary-stitch mb-4">Aktivitas Terkini</h2>
        <p className="text-on-surface-variant font-body-md">Sistem dashboard Mebel Kriya telah aktif. Anda dapat mulai mengelola konten website melalui menu di sebelah kiri.</p>
      </div>
    </div>
  );
}
