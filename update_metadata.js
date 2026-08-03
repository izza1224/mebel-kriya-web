const fs = require('fs');

// 1. Update layout.tsx
const layoutFile = 'c:/MEBEL/app/layout.tsx';
let layoutContent = fs.readFileSync(layoutFile, 'utf8');
layoutContent = layoutContent.replace(
  /export const metadata: Metadata = \{\n  title: "LUXE INTERIOR \| Keahlian Kriya Eksklusif",\n  description: "Website Company Profile Mebel Premium",\n\};/g,
  `export const metadata: Metadata = {
  title: {
    template: "%s | Mebel Jepara",
    default: "Mebel Jepara",
  },
  description: "Website Company Profile Mebel Premium",
};`
);
fs.writeFileSync(layoutFile, layoutContent);

// 2. Update page.tsx
const homeFile = 'c:/MEBEL/app/page.tsx';
let homeContent = fs.readFileSync(homeFile, 'utf8');
if (!homeContent.includes('export const metadata')) {
  homeContent = homeContent.replace(
    'export default function Home() {',
    `import { Metadata } from "next";\n\nexport const metadata: Metadata = {\n  title: "Beranda",\n};\n\nexport default function Home() {`
  );
  fs.writeFileSync(homeFile, homeContent);
}

// 3. Update produk/page.tsx
const produkFile = 'c:/MEBEL/app/produk/page.tsx';
let produkContent = fs.readFileSync(produkFile, 'utf8');
produkContent = produkContent.replace(
  /title: "Luxe Interiors \| Koleksi Furnitur Eksklusif"/gi,
  'title: "Produk"'
);
fs.writeFileSync(produkFile, produkContent);

// 4. Update tentang/page.tsx
const tentangFile = 'c:/MEBEL/app/tentang/page.tsx';
let tentangContent = fs.readFileSync(tentangFile, 'utf8');
tentangContent = tentangContent.replace(
  /title: "Tentang Kami \| LUXE INTERIORS"/g,
  'title: "Tentang Kami"'
);
fs.writeFileSync(tentangFile, tentangContent);

// 5. Create galeri/layout.tsx
const galeriLayoutFile = 'c:/MEBEL/app/galeri/layout.tsx';
const galeriLayoutContent = `import { Metadata } from "next";\n\nexport const metadata: Metadata = {\n  title: "Galeri",\n};\n\nexport default function GaleriLayout({ children }: { children: React.ReactNode }) {\n  return <>{children}</>;\n}`;
fs.writeFileSync(galeriLayoutFile, galeriLayoutContent);

// 6. Create kontak/layout.tsx
const kontakLayoutFile = 'c:/MEBEL/app/kontak/layout.tsx';
const kontakLayoutContent = `import { Metadata } from "next";\n\nexport const metadata: Metadata = {\n  title: "Kontak",\n};\n\nexport default function KontakLayout({ children }: { children: React.ReactNode }) {\n  return <>{children}</>;\n}`;
fs.writeFileSync(kontakLayoutFile, kontakLayoutContent);

// 7. Update produk/[id]/page.tsx
const detailFile = 'c:/MEBEL/app/produk/[id]/page.tsx';
let detailContent = fs.readFileSync(detailFile, 'utf8');
if (!detailContent.includes('export async function generateMetadata')) {
  detailContent = detailContent.replace(
    'export default async function ProductDetailPage',
    `export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const baseId = id.split("-")[0];
  const product = PRODUCTS_DB[baseId];
  return {
    title: product ? product.name : "Produk Tidak Ditemukan",
  };
}\n\nexport default async function ProductDetailPage`
  );
  fs.writeFileSync(detailFile, detailContent);
}

console.log('Done');
