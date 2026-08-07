import { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import VisionMission from "@/components/about/VisionMission";
import WorkshopSection from "@/components/about/WorkshopSection";
import WhyChooseUs from "@/components/about/WhyChooseUs";
import TeamSection from "@/components/about/TeamSection";
import CTASection from "@/components/about/CTASection";
import { getTeamMembers } from "@/services/firebase/team";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "Dari Workshop Kecil Menjadi Karya Seni Eksklusif. Pelajari warisan dan nilai-nilai inti dari Mebel Kriya.",
};

export default async function TentangKamiPage() {
  const teamMembers = await getTeamMembers();

  return (
    <main className="bg-background-stitch min-h-screen">
      <AboutHero />
      <VisionMission />
      <WorkshopSection />
      <WhyChooseUs />
      <TeamSection teamMembers={teamMembers} />
      <CTASection />
    </main>
  );
}
