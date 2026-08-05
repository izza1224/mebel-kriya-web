import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/features/StatsSection";
import ProductShowcase from "@/components/features/ProductShowcase";
import InspirasiInterior from "@/components/gallery/InspirasiInterior";
import CompanyAdvantages from "@/components/features/CompanyAdvantages";
import FurnitureCategories from "@/components/features/FurnitureCategories";
import OrderProcess from "@/components/features/OrderProcess";
import CustomerTestimonials from "@/components/features/CustomerTestimonials";
import FaqMapSection from "@/components/features/FaqMapSection";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Beranda",
};

export default function Home() {
  return (
    <main className="w-full">
      <HeroSection />
      <StatsSection />
      <ProductShowcase />
      <InspirasiInterior />
      <CompanyAdvantages />
      <FurnitureCategories />
      <OrderProcess />
      <CustomerTestimonials />
      <FaqMapSection />
    </main>
  );
}
