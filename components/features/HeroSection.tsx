import { MessageCircle } from "lucide-react";

export default function HeroSection() {
  return (
    <header className="relative h-screen w-full flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0 scale-105">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBSEsezgcOpIz_t1AkCcc6uWCu3WdkHMa95gV4UVJxMgqZe5lglYAM1v7fr-tRGN-28KPlyMcXuZHemnUOkxAXARKlVJqWwCVMChzcli2mpGG6WAH_QOiXyRzB_E3NQIewKp4_-joqIIElbfWB7VfGS-u5g3HTuz-r0ZsdkaT4YTDVJFWIpNkH28TB7lGO5Um27BetEiIaNzBmcRzC5Fqpu0tksD8gqGCwOyo6kB6V30XcecGOK5Vwh')",
          }}
        ></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      <div className="relative z-10 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-2 bg-primary-stitch/10 backdrop-blur-md rounded-full text-primary-stitch font-label-caps text-label-caps mb-6 uppercase tracking-widest">
            Sejak 2009 • Studio Privat
          </span>
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mb-8 leading-tight drop-shadow-lg">
            Karya Seni Eksklusif <br />
            <span className="italic font-light">untuk Hunian Anda</span>
          </h1>
          <div className="flex flex-col sm:flex-row gap-6">
            <button className="px-12 py-5 bg-primary-stitch text-white rounded-full font-label-caps text-label-caps hover:bg-primary-stitch/90 transition-all shadow-xl hover:translate-y-[-2px] active:scale-95 cursor-pointer">
              LIHAT KATALOG
            </button>
            <button className="px-12 py-5 bg-white/20 backdrop-blur-xl border border-white/30 text-white rounded-full font-label-caps text-label-caps hover:bg-white/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <MessageCircle className="w-5 h-5 fill-current" />
              KONSULTASI VIA WHATSAPP
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
