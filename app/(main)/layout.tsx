import { AnimatedNavFramer } from "@/components/ui/navigation-menu";
import Footer from "@/components/shared/Footer";
import FloatingWhatsApp from "@/components/shared/FloatingWhatsApp";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <AnimatedNavFramer />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
