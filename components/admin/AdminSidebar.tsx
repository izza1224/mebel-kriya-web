"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/providers/AuthProvider";
import { 
  LayoutDashboard, 
  Image as ImageIcon, 
  Settings, 
  LogOut,
  Package,
  Layers,
  MessageSquare
} from "lucide-react";

export function AdminSidebar() {
  const pathname = usePathname();
  const { signOut } = useAuth();

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, isActive: pathname === "/dashboard", disabled: false },
    { name: "Inspirasi Interior", href: "/dashboard/inspirations", icon: ImageIcon, isActive: pathname.startsWith("/dashboard/inspirations") },
    { name: "Produk", href: "/dashboard/products", icon: Package, isActive: pathname.startsWith("/dashboard/products") },
    { name: "Sang Kreator", href: "/dashboard/team", icon: Layers, isActive: pathname.startsWith("/dashboard/team") },
    { name: "Testimoni", href: "/dashboard/testimonials", icon: MessageSquare, isActive: pathname.startsWith("/dashboard/testimonials") },
    { name: "Pengaturan Website", href: "/dashboard/settings", icon: Settings, isActive: pathname.startsWith("/dashboard/settings") },
  ];

  return (
    <div className="w-64 bg-white border-r border-outline-variant/30 h-full flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b border-outline-variant/30">
        <h1 className="font-display-lg text-xl text-primary-stitch uppercase tracking-widest">
          Mebel Kriya
        </h1>
        <p className="text-xs text-on-surface-variant mt-1 font-label-caps">Admin Portal</p>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-2">
        <div className="text-xs font-semibold text-outline uppercase tracking-wider mb-2 px-2">Menu Utama</div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return item.disabled ? (
            <div
              key={item.name}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-outline cursor-not-allowed text-sm font-medium transition-colors"
            >
              <Icon className="w-5 h-5 opacity-50" />
              <span>{item.name}</span>
            </div>
          ) : (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                item.isActive 
                  ? "bg-primary-stitch text-white shadow-md shadow-primary-stitch/20" 
                  : "text-on-surface-variant hover:bg-surface-container-low hover:text-primary-stitch"
              }`}
            >
              <Icon className={`w-5 h-5 ${item.isActive ? "text-white" : "text-outline group-hover:text-primary-stitch"}`} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-outline-variant/30">
        <button
          onClick={signOut}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Keluar (Logout)</span>
        </button>
      </div>
    </div>
  );
}
