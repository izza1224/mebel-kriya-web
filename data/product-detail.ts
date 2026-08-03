export interface ProductColor {
  id: string;
  hex: string;
  name: string;
}

export interface ProductSpec {
  icon: string;
  label: string;
  value: string;
}

export interface ProductFeature {
  title: string;
  content: string[];
}

export interface RelatedProduct {
  id: string;
  name: string;
  material: string;
  imageUrl: string;
  imageAlt: string;
}

export interface ProductDetail {
  id: string;
  category: string;
  subcategory: string;
  series: string;
  name: string;
  description: string;
  images: {
    main: {
      url: string;
      alt: string;
    };
    gallery: {
      url: string;
      alt: string;
    }[];
  };
  colors: ProductColor[];
  defaultColorId: string;
  specs: ProductSpec[];
  features: ProductFeature[];
  relatedProducts: RelatedProduct[];
  price?: string;
}

const related = [
  {
    id: "eksekutif",
    name: "Meja Kerja Eksekutif",
    material: "Walnut & Marmer",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJ0x-VekFMT_FAjyRAk_82YuW1TnQUy2aRNr10V2hJG7-ejVkVhB_3pJaSZSLl7RS85XjwkDyEAMszFKWXNEPPH6rqdulk7W9FC44fIPAVr7CVsunGkApKL_NcpHz0w8o88YpwswfwlLbYgUs_u9W3I5sYkZSzXfVfiRsnButNjlshfLE99iLBXVkIwqjQCQDQOFJkA3gJlxy5yH7oCiDwnDLsVWqbpdy1qaa10g9Hd7OIICSiXORo",
    imageAlt: "A minimalist solid walnut side table..."
  },
  {
    id: "nebula",
    name: "Karpet Wol Nebula",
    material: "Krem Organik",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA51FdPa-cJ_2v9vq-4CdezUFQeKlKnbEAqZh7DBTlgEf6O5Zss2Aejw_ME-kL0o9zAHHB89Qhb80XNwvMOW3aD3saJFYtmuprm5hI0g77M3M5ZeuDiZfYE_vObK1tVl4avG9CzMvCjTx7AO-b1CDMTiw23lIPjMSBvNgvZ-tXHyVxSQJeQqZG0AFxhKYTA4Oxb9AcUSympAcnlTEO3_RPBCJxX8JepSkbrz4ui0zFRFphYQaNoKNMi",
    imageAlt: "A hand-knotted oversized area rug..."
  },
  {
    id: "eos",
    name: "Lampu Lantai Eos",
    material: "Kuningan & Linen",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4bEeKCAICg5Qj2J_rybPwEeocPVJPN8W9ZCfVvtsSCRtHprcIliYoa5O-cWU3jmllcyxPhryDeKIgw0V252JiEwNxUAs5CjzkFnqUGisFDWxLlN0bwtO_bdwvnWxn0_PQbYdDBTtnRL64PZxd3yjgoe2UHcYYYyHMPnbu-tBU5wDvyeVAiwZeb2bDKZqelfa6qcqi_2EaW_xBfx-NYQRBuYmq1Ogzv8G34FbA_lqgf_kKSnaDD8OY",
    imageAlt: "A sculptural floor lamp with a brushed brass base..."
  }
];

export const PRODUCTS_DB: Record<string, ProductDetail> = {
  arlow: {
    id: "arlow",
    category: "Produk",
    subcategory: "Kursi",
    series: "Seri Heritage",
    name: "Kursi Lounge Arlow",
    price: "Rp 54.250.000",
    description: "Kursi lounge elegan dengan rangka kayu walnut solid dan dudukan beludru premium berwarna hijau zamrud.",
    images: {
      main: { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuByBK0RmhEy-mPse3hl5sfPuQSDv5AOvpCA1pJXrUMQNQH2iWZcmAzPYzO5p-Q27Aw5niLgWVhylsKSCS5wzcjkE82A2tBloZKCoCV0jxKhY6gJ-yO2_yNwJn0StUuSPVFv-nR5S6ItjEgSn8cV0dssVG-GxcEBa9a8upsO9yDl0GpGoruBKgzJhYocT3J4e-yBs_O1exxunRAYiVMvyGEaBU0pxUuJo4mB44PxWKu1s99ZDTagiR_-", alt: "Kursi Lounge Arlow" },
      gallery: [
        { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuByBK0RmhEy-mPse3hl5sfPuQSDv5AOvpCA1pJXrUMQNQH2iWZcmAzPYzO5p-Q27Aw5niLgWVhylsKSCS5wzcjkE82A2tBloZKCoCV0jxKhY6gJ-yO2_yNwJn0StUuSPVFv-nR5S6ItjEgSn8cV0dssVG-GxcEBa9a8upsO9yDl0GpGoruBKgzJhYocT3J4e-yBs_O1exxunRAYiVMvyGEaBU0pxUuJo4mB44PxWKu1s99ZDTagiR_-", alt: "Detail 1" }
      ]
    },
    colors: [
      { id: "emerald", hex: "#1B4D3E", name: "Emerald Green" },
      { id: "walnut", hex: "#8B5E3C", name: "Classic Walnut" }
    ],
    defaultColorId: "emerald",
    specs: [
      { icon: "forest", label: "Rangka", value: "Solid Walnut" },
      { icon: "texture", label: "Bahan", value: "Beludru Premium" },
      { icon: "schedule", label: "Produksi", value: "4-6 Minggu" },
      { icon: "verified", label: "Garansi", value: "5 Tahun" }
    ],
    features: [
      { title: "Dimensi", content: ["Tinggi: 85cm", "Lebar: 70cm", "Kedalaman: 80cm"] },
      { title: "Material & Perawatan", content: ["Solid Walnut bersertifikat FSC. Upholstery beludru premium. Direkomendasikan pembersihan profesional."] }
    ],
    relatedProducts: related
  },
  horizon: {
    id: "horizon",
    category: "Produk",
    subcategory: "Meja",
    series: "Seri Signature",
    name: "Meja Makan Horizon",
    price: "Rp 81.700.000",
    description: "Meja makan bundar dari kayu oak solid berdesain unik dengan aksen kuningan di bagian tengah, sempurna untuk ruang makan modern.",
    images: {
      main: { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxUZbdNrYLNdWjPSZlvlVcis8A9zX00M3CFw-bETTwN_2HdBi7oYjY3Uoqn6Fwpkkxi-TrmMhTJa7ED9k2zLDjk5UoJVukGDVXpQfCXCpwjNbA8-3aTmBRYdJO43yLHJKQhmo_mUFwqYHh8EYN0ggaCtUCEZnAIfcnz86LJWxFxjc1m8-l9vNBEizwCoBpJtB2GMwvwvJb58R7vNZHzqHdJghsbUckfbeYPMIyF8xb7_PTkdf_BPRK", alt: "Meja Makan Horizon" },
      gallery: [
        { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxUZbdNrYLNdWjPSZlvlVcis8A9zX00M3CFw-bETTwN_2HdBi7oYjY3Uoqn6Fwpkkxi-TrmMhTJa7ED9k2zLDjk5UoJVukGDVXpQfCXCpwjNbA8-3aTmBRYdJO43yLHJKQhmo_mUFwqYHh8EYN0ggaCtUCEZnAIfcnz86LJWxFxjc1m8-l9vNBEizwCoBpJtB2GMwvwvJb58R7vNZHzqHdJghsbUckfbeYPMIyF8xb7_PTkdf_BPRK", alt: "Detail 1" }
      ]
    },
    colors: [
      { id: "oak", hex: "#D4C3A3", name: "Natural Oak" },
      { id: "brass", hex: "#C5A059", name: "Brass Accent" }
    ],
    defaultColorId: "oak",
    specs: [
      { icon: "forest", label: "Material", value: "Oak Solid" },
      { icon: "texture", label: "Finishing", value: "Natural Oil" },
      { icon: "schedule", label: "Produksi", value: "6-8 Minggu" },
      { icon: "verified", label: "Garansi", value: "10 Tahun" }
    ],
    features: [
      { title: "Dimensi", content: ["Diameter: 150cm", "Tinggi: 76cm", "Kapasitas: 6 Orang"] },
      { title: "Material & Perawatan", content: ["Kayu Oak solid. Bersihkan dengan kain lembab."] }
    ],
    relatedProducts: related
  },
  nocturne: {
    id: "nocturne",
    category: "Produk",
    subcategory: "Tempat Tidur",
    series: "Seri Modern",
    name: "Rangka Tempat Tidur Nocturne",
    description: "Tempat peristirahatan profil rendah berlapis beludru Italia. Dibuat dengan sistem penyangga baja tersembunyi untuk kestabilan tanpa suara, memastikan tidur malam yang sempurna.",
    images: {
      main: {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfPlcmhKQo5ETkSqeL92di991fMGgtKLZ8w0Yp1-DzPaINRl6BL16aHMvsrWIVeYX4wi4qQVsq_ej6v6VlPCWtetHuMfq7wDCDCm2H1dyYixYrz0ylpLRYC0pe7FA2OHWEvwed_b1CSRNbjNq_lvH1VjiH6X9oLQKlvogdCzDEMH-NszjypJxOUHzS9a-_8HT4mYMqUA3CHrc3hftalvkuowNK5qScmh9BgdaRQ_RXR5Sfh0HsWh6j",
        alt: "Rangka Tempat Tidur Nocturne"
      },
      gallery: [
        { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfPlcmhKQo5ETkSqeL92di991fMGgtKLZ8w0Yp1-DzPaINRl6BL16aHMvsrWIVeYX4wi4qQVsq_ej6v6VlPCWtetHuMfq7wDCDCm2H1dyYixYrz0ylpLRYC0pe7FA2OHWEvwed_b1CSRNbjNq_lvH1VjiH6X9oLQKlvogdCzDEMH-NszjypJxOUHzS9a-_8HT4mYMqUA3CHrc3hftalvkuowNK5qScmh9BgdaRQ_RXR5Sfh0HsWh6j", alt: "Detail 1" },
        { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfPlcmhKQo5ETkSqeL92di991fMGgtKLZ8w0Yp1-DzPaINRl6BL16aHMvsrWIVeYX4wi4qQVsq_ej6v6VlPCWtetHuMfq7wDCDCm2H1dyYixYrz0ylpLRYC0pe7FA2OHWEvwed_b1CSRNbjNq_lvH1VjiH6X9oLQKlvogdCzDEMH-NszjypJxOUHzS9a-_8HT4mYMqUA3CHrc3hftalvkuowNK5qScmh9BgdaRQ_RXR5Sfh0HsWh6j", alt: "Detail 2" },
        { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfPlcmhKQo5ETkSqeL92di991fMGgtKLZ8w0Yp1-DzPaINRl6BL16aHMvsrWIVeYX4wi4qQVsq_ej6v6VlPCWtetHuMfq7wDCDCm2H1dyYixYrz0ylpLRYC0pe7FA2OHWEvwed_b1CSRNbjNq_lvH1VjiH6X9oLQKlvogdCzDEMH-NszjypJxOUHzS9a-_8HT4mYMqUA3CHrc3hftalvkuowNK5qScmh9BgdaRQ_RXR5Sfh0HsWh6j", alt: "Detail 3" },
        { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfPlcmhKQo5ETkSqeL92di991fMGgtKLZ8w0Yp1-DzPaINRl6BL16aHMvsrWIVeYX4wi4qQVsq_ej6v6VlPCWtetHuMfq7wDCDCm2H1dyYixYrz0ylpLRYC0pe7FA2OHWEvwed_b1CSRNbjNq_lvH1VjiH6X9oLQKlvogdCzDEMH-NszjypJxOUHzS9a-_8HT4mYMqUA3CHrc3hftalvkuowNK5qScmh9BgdaRQ_RXR5Sfh0HsWh6j", alt: "Detail 4" }
      ]
    },
    colors: [
      { id: "velvet-grey", hex: "#5C5C5C", name: "Grey Velvet" },
      { id: "velvet-navy", hex: "#2A3441", name: "Midnight Navy" }
    ],
    defaultColorId: "velvet-grey",
    specs: [
      { icon: "forest", label: "Rangka", value: "Baja & Kayu Solid" },
      { icon: "texture", label: "Pelapis", value: "Beludru Premium" },
      { icon: "schedule", label: "Produksi", value: "8-10 Minggu" },
      { icon: "verified", label: "Garansi", value: "15 Tahun" }
    ],
    features: [
      {
        title: "Dimensi (King Size)",
        content: ["Panjang: 215cm", "Lebar: 195cm", "Tinggi Headboard: 110cm"]
      },
      {
        title: "Material & Perawatan",
        content: ["Beludru Italia yang tahan noda. Vakum secara teratur."]
      }
    ],
    relatedProducts: related
  },
  solstice: {
    id: "solstice",
    category: "Produk",
    subcategory: "Lampu",
    series: "Seri Illumi",
    name: "Lampu Lantai Solstice",
    description: "Kuningan sikat dan kaca tiup tangan. Sebuah patung bercahaya yang menentukan atmosfer ruang tamu modern mana pun dengan cahayanya yang lembut dan menyebar.",
    images: {
      main: {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzrxJuYqezSXcUJ46_cisKC4COOQhCsuhrV2qswmwRSLg_YTKchRhsLSkebV6VybgTN5G8hhHseIwNQp5neJ3bouBEIRTUcyaSe371cS1Ucy7Pr3u6a9fxhu9uQK94OothkSeuWlpHxp85_COq1zcOCtZqPYu0VAdqkVZpoF0VeVAR9uiH8T0YXoZtD8cEHbjWjsXPMeLAjzfLajUyy_MEEL2w6jKBABihxTemtalnK6QYYOfDzeDf",
        alt: "Lampu Lantai Solstice"
      },
      gallery: [
        { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzrxJuYqezSXcUJ46_cisKC4COOQhCsuhrV2qswmwRSLg_YTKchRhsLSkebV6VybgTN5G8hhHseIwNQp5neJ3bouBEIRTUcyaSe371cS1Ucy7Pr3u6a9fxhu9uQK94OothkSeuWlpHxp85_COq1zcOCtZqPYu0VAdqkVZpoF0VeVAR9uiH8T0YXoZtD8cEHbjWjsXPMeLAjzfLajUyy_MEEL2w6jKBABihxTemtalnK6QYYOfDzeDf", alt: "Detail 1" },
        { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzrxJuYqezSXcUJ46_cisKC4COOQhCsuhrV2qswmwRSLg_YTKchRhsLSkebV6VybgTN5G8hhHseIwNQp5neJ3bouBEIRTUcyaSe371cS1Ucy7Pr3u6a9fxhu9uQK94OothkSeuWlpHxp85_COq1zcOCtZqPYu0VAdqkVZpoF0VeVAR9uiH8T0YXoZtD8cEHbjWjsXPMeLAjzfLajUyy_MEEL2w6jKBABihxTemtalnK6QYYOfDzeDf", alt: "Detail 2" },
        { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzrxJuYqezSXcUJ46_cisKC4COOQhCsuhrV2qswmwRSLg_YTKchRhsLSkebV6VybgTN5G8hhHseIwNQp5neJ3bouBEIRTUcyaSe371cS1Ucy7Pr3u6a9fxhu9uQK94OothkSeuWlpHxp85_COq1zcOCtZqPYu0VAdqkVZpoF0VeVAR9uiH8T0YXoZtD8cEHbjWjsXPMeLAjzfLajUyy_MEEL2w6jKBABihxTemtalnK6QYYOfDzeDf", alt: "Detail 3" },
        { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzrxJuYqezSXcUJ46_cisKC4COOQhCsuhrV2qswmwRSLg_YTKchRhsLSkebV6VybgTN5G8hhHseIwNQp5neJ3bouBEIRTUcyaSe371cS1Ucy7Pr3u6a9fxhu9uQK94OothkSeuWlpHxp85_COq1zcOCtZqPYu0VAdqkVZpoF0VeVAR9uiH8T0YXoZtD8cEHbjWjsXPMeLAjzfLajUyy_MEEL2w6jKBABihxTemtalnK6QYYOfDzeDf", alt: "Detail 4" }
      ]
    },
    colors: [
      { id: "brass", hex: "#C5A059", name: "Brushed Brass" },
      { id: "black", hex: "#1A1A1A", name: "Matte Black" }
    ],
    defaultColorId: "brass",
    specs: [
      { icon: "forest", label: "Material", value: "Kuningan & Kaca" },
      { icon: "texture", label: "Cahaya", value: "Warm LED" },
      { icon: "schedule", label: "Produksi", value: "2-3 Minggu" },
      { icon: "verified", label: "Garansi", value: "5 Tahun" }
    ],
    features: [
      {
        title: "Dimensi",
        content: ["Tinggi: 165cm", "Diameter Dasar: 30cm"]
      },
      {
        title: "Kelengkapan",
        content: ["Termasuk bohlam LED pintar yang dapat diredupkan."]
      }
    ],
    relatedProducts: related
  },
  eksekutif: {
    id: "eksekutif",
    category: "Produk",
    subcategory: "Meja",
    series: "Seri Profesional",
    name: "Meja Kerja Eksekutif",
    price: "Rp 76.200.000",
    description: "Meja kerja mewah berlapis kulit Italia dengan manajemen kabel terintegrasi, dirancang untuk ruang kerja profesional.",
    images: {
      main: { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEhSP9_D7yUlCEVzNayru_sBD_6eU9ITq2l2il5g1ERHnQPvzazPUpa3GiDPDW1Z81dVWeYDzuwx2EHyZDxzcESXaPm_cv-LprgD9EyyilWVSuf2y7vCLkoSlaCrP_wes9rOYCQKGwsd1DID_ra9i28NsLtKU2m0Y9kg_y4nZ4dMbpc77lT34Mv4ajMOFS5LYsyLiPwlOQ8RXgWoHPkz4SRwcEhw4czCv5kOTzm3F58EbOn-C54UbB", alt: "Meja Kerja Eksekutif" },
      gallery: [
        { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEhSP9_D7yUlCEVzNayru_sBD_6eU9ITq2l2il5g1ERHnQPvzazPUpa3GiDPDW1Z81dVWeYDzuwx2EHyZDxzcESXaPm_cv-LprgD9EyyilWVSuf2y7vCLkoSlaCrP_wes9rOYCQKGwsd1DID_ra9i28NsLtKU2m0Y9kg_y4nZ4dMbpc77lT34Mv4ajMOFS5LYsyLiPwlOQ8RXgWoHPkz4SRwcEhw4czCv5kOTzm3F58EbOn-C54UbB", alt: "Detail 1" }
      ]
    },
    colors: [
      { id: "ebony", hex: "#2E2A27", name: "Ebony" },
      { id: "leather", hex: "#5C4033", name: "Italian Leather" }
    ],
    defaultColorId: "ebony",
    specs: [
      { icon: "forest", label: "Material", value: "Kayu Ebony & Kulit" },
      { icon: "texture", label: "Fitur", value: "Manajemen Kabel" },
      { icon: "schedule", label: "Produksi", value: "8-10 Minggu" },
      { icon: "verified", label: "Garansi", value: "10 Tahun" }
    ],
    features: [
      { title: "Dimensi", content: ["Panjang: 200cm", "Lebar: 90cm", "Tinggi: 75cm"] },
      { title: "Detail", content: ["Dilengkapi laci tersembunyi dan power outlet terintegrasi."] }
    ],
    relatedProducts: related
  },
  cloud: {
    id: "cloud",
    category: "Produk",
    subcategory: "Sofa",
    series: "Seri Modern",
    name: "Sofa Modular Cloud",
    description: "Kemewahan adaptif untuk rumah modern. Sistem modul empuk yang dapat dikonfigurasi ulang sesuai kebutuhan pertemuan Anda.",
    images: {
      main: {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDskKQ2euCjX_wpcSXa-ugLNgONxiMaXIeYQJw2RjjPvCXQ9YuFZFARMdcL8ye9XBNgGF8619M79cT5ifIol5q8dWrDw0sxiKVJ65SR2POLAyj7Db7vzEwDf_cNQpRWwtrymXMZaGpZDO7mdeV-A8Xlmew4OQmkfYxSmnLRguGIVQcJgSfASMU8mfKifzB-tPkYy3p_0vzaOZ_1w818lrOvfvGTDkx6VHEFUHBhV3QnR9DTSMGqGpYL",
        alt: "Sofa Modular Cloud"
      },
      gallery: [
        { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDskKQ2euCjX_wpcSXa-ugLNgONxiMaXIeYQJw2RjjPvCXQ9YuFZFARMdcL8ye9XBNgGF8619M79cT5ifIol5q8dWrDw0sxiKVJ65SR2POLAyj7Db7vzEwDf_cNQpRWwtrymXMZaGpZDO7mdeV-A8Xlmew4OQmkfYxSmnLRguGIVQcJgSfASMU8mfKifzB-tPkYy3p_0vzaOZ_1w818lrOvfvGTDkx6VHEFUHBhV3QnR9DTSMGqGpYL", alt: "Detail 1" },
        { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDskKQ2euCjX_wpcSXa-ugLNgONxiMaXIeYQJw2RjjPvCXQ9YuFZFARMdcL8ye9XBNgGF8619M79cT5ifIol5q8dWrDw0sxiKVJ65SR2POLAyj7Db7vzEwDf_cNQpRWwtrymXMZaGpZDO7mdeV-A8Xlmew4OQmkfYxSmnLRguGIVQcJgSfASMU8mfKifzB-tPkYy3p_0vzaOZ_1w818lrOvfvGTDkx6VHEFUHBhV3QnR9DTSMGqGpYL", alt: "Detail 2" },
        { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDskKQ2euCjX_wpcSXa-ugLNgONxiMaXIeYQJw2RjjPvCXQ9YuFZFARMdcL8ye9XBNgGF8619M79cT5ifIol5q8dWrDw0sxiKVJ65SR2POLAyj7Db7vzEwDf_cNQpRWwtrymXMZaGpZDO7mdeV-A8Xlmew4OQmkfYxSmnLRguGIVQcJgSfASMU8mfKifzB-tPkYy3p_0vzaOZ_1w818lrOvfvGTDkx6VHEFUHBhV3QnR9DTSMGqGpYL", alt: "Detail 3" },
        { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDskKQ2euCjX_wpcSXa-ugLNgONxiMaXIeYQJw2RjjPvCXQ9YuFZFARMdcL8ye9XBNgGF8619M79cT5ifIol5q8dWrDw0sxiKVJ65SR2POLAyj7Db7vzEwDf_cNQpRWwtrymXMZaGpZDO7mdeV-A8Xlmew4OQmkfYxSmnLRguGIVQcJgSfASMU8mfKifzB-tPkYy3p_0vzaOZ_1w818lrOvfvGTDkx6VHEFUHBhV3QnR9DTSMGqGpYL", alt: "Detail 4" }
      ]
    },
    colors: [
      { id: "cream", hex: "#F3EDE4", name: "Cream Bouclé" },
      { id: "grey", hex: "#8F9295", name: "Stone Grey" }
    ],
    defaultColorId: "cream",
    specs: [
      { icon: "forest", label: "Rangka", value: "Kayu Pinus" },
      { icon: "texture", label: "Bahan", value: "Kain Bouclé" },
      { icon: "schedule", label: "Produksi", value: "6-8 Minggu" },
      { icon: "verified", label: "Garansi", value: "10 Tahun" }
    ],
    features: [
      {
        title: "Dimensi Modul",
        content: ["Tiap Modul: 100cm x 100cm x 75cm"]
      },
      {
        title: "Konfigurasi",
        content: ["Dapat dipisah dan digabung menggunakan pengait tersembunyi."]
      }
    ],
    relatedProducts: related
  }
};
