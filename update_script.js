const fs = require('fs');
const path = require('path');

const file = 'c:/MEBEL/data/product-detail.ts';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(/arlow: \{[\s\S]*?relatedProducts: related\n  \},/g, `arlow: {
    id: "arlow",
    category: "Produk",
    subcategory: "Kursi",
    series: "Seri Heritage",
    name: "Kursi Lounge Arlow",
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
  },`);

content = content.replace(/horizon: \{[\s\S]*?relatedProducts: related\n  \},/g, `horizon: {
    id: "horizon",
    category: "Produk",
    subcategory: "Meja",
    series: "Seri Signature",
    name: "Meja Makan Horizon",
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
  },`);

content = content.replace(/eksekutif: \{[\s\S]*?relatedProducts: related\n  \},/g, `eksekutif: {
    id: "eksekutif",
    category: "Produk",
    subcategory: "Meja",
    series: "Seri Profesional",
    name: "Meja Kerja Eksekutif",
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
  },`);

fs.writeFileSync(file, content);

const gridFile = 'c:/MEBEL/components/features/produk/ProductGrid.tsx';
let grid = fs.readFileSync(gridFile, 'utf8');

grid = grid.replace(/description: "Rangka kayu walnut solid dengan pelapis bouclé Italia premium. Dirancang untuk kenyamanan maksimal dan kesan abadi."/g, 'description: "Kursi lounge elegan dengan rangka kayu walnut solid dan dudukan beludru premium berwarna hijau zamrud."');
grid = grid.replace(/description: "Ekspresi monolitik dari kayu oak Nordik. Dilengkapi sistem penyambungan unik yang terlihat indah melalui permukaan meja."/g, 'description: "Meja makan bundar dari kayu oak solid berdesain unik dengan aksen kuningan di bagian tengah, sempurna untuk ruang makan modern."');
grid = grid.replace(/description: "Kayu ash bernuansa eboni dengan perangkat keras kuningan solid. Menawarkan penyimpanan luas dalam profil arsitektural yang ramping."/g, 'description: "Meja kerja mewah berlapis kulit Italia dengan manajemen kabel terintegrasi."');
grid = grid.replace(/category: "Penyimpanan"/g, 'category: "Meja"');

fs.writeFileSync(gridFile, grid);
console.log('Success');
