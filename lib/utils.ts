import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price?: string) {
  if (!price) return "";
  if (price.toLowerCase().startsWith("rp")) return price;
  const num = Number(price.replace(/\D/g, ""));
  if (isNaN(num) || num === 0) return price;
  return "Rp " + new Intl.NumberFormat("id-ID").format(num);
}
