export default function OrderProcess() {
  return (
    <section className="py-section-gap bg-surface-container-low">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center mb-20">
        <span className="text-primary-stitch font-label-caps text-label-caps tracking-[0.2em] uppercase">
          Proses Kreatif
        </span>
        <h2 className="font-display-lg text-headline-lg mt-4">
          Dari Konsep Menjadi Kreasi Nyata
        </h2>
      </div>
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto grid md:grid-cols-3 gap-12">
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center font-display-lg text-headline-md text-primary-container shadow-sm mb-8">
            01
          </div>
          <h3 className="font-headline-md text-headline-md mb-4">Desain</h3>
          <p className="text-on-surface-variant max-w-xs">
            Sesi kolaborasi di mana kami menerjemahkan visi Anda menjadi sketsa teknis dan pemilihan material yang sempurna.
          </p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center font-display-lg text-headline-md text-primary-container shadow-sm mb-8">
            02
          </div>
          <h3 className="font-headline-md text-headline-md mb-4">Kriya</h3>
          <p className="text-on-surface-variant max-w-xs">
            Seniman kami menghabiskan waktu berminggu-minggu membentuk dan merakit furnitur Anda dengan presisi tinggi.
          </p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center font-display-lg text-headline-md text-primary-container shadow-sm mb-8">
            03
          </div>
          <h3 className="font-headline-md text-headline-md mb-4">Pengiriman</h3>
          <p className="text-on-surface-variant max-w-xs">
            Layanan pengantaran dan instalasi premium untuk memastikan setiap unit terpasang sempurna di tempatnya.
          </p>
        </div>
      </div>
    </section>
  );
}
