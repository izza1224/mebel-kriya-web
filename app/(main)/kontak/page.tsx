"use client";

import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactMapSocial from "@/components/contact/ContactMapSocial";

export default function KontakPage() {
  return (
    <main className="bg-background-stitch min-h-screen">
      <ContactHero />
      
      {/* Main Content Area: Bento-style Grid */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <ContactForm />
          <ContactInfo />
        </div>
      </section>

      <ContactMapSocial />
    </main>
  );
}
