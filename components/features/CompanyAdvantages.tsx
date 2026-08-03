import { Hammer, Leaf, ShieldCheck } from "lucide-react";

export default function CompanyAdvantages() {
  return (
    <section className="py-section-gap bg-surface">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto grid md:grid-cols-3 gap-16">
        <div className="space-y-6">
          <Hammer className="w-10 h-10 text-primary-stitch stroke-[1.5]" />
          <h3 className="font-headline-md text-headline-md">Buatan Tangan</h3>
          <p className="text-on-surface-variant font-body-md leading-relaxed">
            Setiap unit dibuat dengan teliti oleh seniman kriya ahli di studio privat kami, memastikan tingkat detail yang tidak dapat dicapai oleh manufaktur industrial.
          </p>
        </div>
        <div className="space-y-6">
          <Leaf className="w-10 h-10 text-primary-stitch stroke-[1.5]" />
          <h3 className="font-headline-md text-headline-md">Ramah Lingkungan</h3>
          <p className="text-on-surface-variant font-body-md leading-relaxed">
            Kami hanya menggunakan kayu bersertifikasi FSC dan pelapis ramah lingkungan, mengutamakan kesehatan hunian Anda dan kelestarian alam.
          </p>
        </div>
        <div className="space-y-6">
          <ShieldCheck className="w-10 h-10 text-primary-stitch stroke-[1.5]" />
          <h3 className="font-headline-md text-headline-md">Garansi Seumur Hidup</h3>
          <p className="text-on-surface-variant font-body-md leading-relaxed">
            Komitmen kami terhadap keunggulan melampaui generasi. Kami menjamin integritas struktural setiap karya eksklusif kami selamanya.
          </p>
        </div>
      </div>
    </section>
  );
}
