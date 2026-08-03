export default function FurnitureCategories() {
  return (
    <section className="py-section-gap">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-gutter h-auto md:h-[800px]">
          <div className="h-[400px] md:h-auto md:col-span-2 md:row-span-2 relative rounded-xl overflow-hidden group cursor-pointer">
            <img
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              alt="Luxury living room"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0yQzfq2QEtOpJXZ2q6VBfry-opbYVB9tqMAHb3Nctv7tXM5F1-WKDkQqv-iTiJZ8IJWI-EfV1DMp5D9hKkMm5H3oZmwU6LfGVNhyPOYiYOE1ekulKuZUALipu--fiXY4oRMDcXs0-ccG64x7UkS8TL87RuN50v6ByUMrM4FQbRWnBpv_NrONbx0-QAtlMXiNI_2DQkT416MZBIc3V_uYwQqFAHFk7L0D4UEIBA-_9cW7OV1AatrDt"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-10 left-10 text-white">
              <h4 className="font-display-lg text-headline-lg">Ruang Keluarga</h4>
              <p className="font-label-caps text-label-caps opacity-80 mt-2">
                TEMPAT BERSANTAI UTAMA
              </p>
            </div>
          </div>
          <div className="h-[300px] md:h-auto md:col-span-2 relative rounded-xl overflow-hidden group cursor-pointer">
            <img
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              alt="Elegant dining room"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYoNjD_lOvp8NqyIX4R4vyGsERKLO2OfCUcQ7Auylkf7U6CkKMLCQ49RJLmPC9UKmzEtVxMJefdVbg5YwJwChfdyAo4W1gPT3g-zqdywpSQuma9rXnAVwh5Ce1iIozK-hqxenfiMBjM5yoCHAhCZB-WpwA31NRLMdkPz8s7kuby0BtB_qQlbDIWuRu_gZ8P0fV8BCrHRAe6i3kBkoO-qT4nWjpj0jIOcwM40z_gttY2MBdXKfXsGwm"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <h4 className="font-display-lg text-headline-md">Ruang Makan</h4>
              <p className="font-label-caps text-label-caps opacity-80 mt-1">
                JAMUAN YANG BERKESAN
              </p>
            </div>
          </div>
          <div className="h-[300px] md:h-auto relative rounded-xl overflow-hidden group cursor-pointer">
            <img
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              alt="Serene luxury bedroom"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCVxiY4KY3KWbQ8uzbk_Fitt-VU9MdKS541w6LZnHre3zrMpBNCQv7dg-0xS12nt3rQCz6R54KCBusDVgFvfiI60hCIj_BKRlQu0PyrjsGlXxMvkR1WAnzhc3U5xzQqDGl2lyAc1No6ZcnVuQqhCeoXrz_j76KLBWJUVTCzLh7tMCW0xsgpgDUiXcr3u5GmfvlC9Uq6mYdv8Qh1oVM_YpHHRGgj92Af0sgEmiiIREauVeHy0E492KY"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h4 className="font-display-lg text-headline-md">Kamar Tidur</h4>
            </div>
          </div>
          <div className="h-[300px] md:h-auto relative rounded-xl overflow-hidden group cursor-pointer">
            <img
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              alt="Sophisticated home workspace"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVi1oUKIPgIDnxJn918RCGoT_zYKxTEg_dafTxEeJJLl303tba8W7yYjzulqkHFKwS0MaCVi0tDmRcfe5DiWAe3X99nTCZU66EI-4_YgYt5tan38Pu4JWZM2oYvpnhi7lL5qodeImmCrIhh9MESCBFPU0uqHScAcHUVVbE18K-0Wsxm_nkHbVaQBTGXqS52cBO0X1jBOKC8DuACjaJaD8usB0cLwoaET8TghCPNDOxT9oS3_hOl10u"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h4 className="font-display-lg text-headline-md">Ruang Kerja</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
