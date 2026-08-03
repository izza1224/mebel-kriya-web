const fs = require('fs');

function replaceInFile(filePath, replacements) {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;
  
  for (const { from, to } of replacements) {
    if (content.match(from)) {
      content = content.replace(from, to);
      changed = true;
    }
  }

  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated: ${filePath}`);
  }
}

// 1. app/layout.tsx
replaceInFile('c:/MEBEL/app/layout.tsx', [
  { from: /Mebel Jepara/g, to: 'Mebel Kriya' }
]);

// 2. app/tentang/page.tsx
replaceInFile('c:/MEBEL/app/tentang/page.tsx', [
  { from: /Tentang Kami \| LUXE INTERIORS/g, to: 'Tentang Kami' },
  { from: /Luxe Interiors/g, to: 'Mebel Kriya' }
]);

// 3. components/shared/Header.tsx
replaceInFile('c:/MEBEL/components/shared/Header.tsx', [
  { from: /LUXE INTERIORS/g, to: 'MEBEL KRIYA' }
]);

// 4. components/ui/navigation-menu.tsx
replaceInFile('c:/MEBEL/components/ui/navigation-menu.tsx', [
  { from: /Mebel Jepara/g, to: 'Mebel Kriya' }
]);

// 5. components/shared/Footer.tsx
replaceInFile('c:/MEBEL/components/shared/Footer.tsx', [
  { from: /Mebel Jepara/g, to: 'Mebel Kriya' },
  { from: /Sebuah pernyataan gaya hidup bagi mereka yang menghargai harmoni antara keindahan dan fungsionalitas\./g, to: 'Mebel Kriya menghadirkan furniture berkualitas dengan sentuhan keahlian pengrajin Indonesia, menggabungkan desain modern, material pilihan, dan pengerjaan yang presisi untuk menciptakan ruang yang nyaman dan elegan.' }
]);

// 6. components/home/HeroSection.tsx
replaceInFile('c:/MEBEL/components/home/HeroSection.tsx', [
  { from: /Mebel Jepara/g, to: 'Mebel Kriya' },
  { from: /Karya seni pesanan khusus untuk penikmat modern\. Mendefinisikan keanggunan melalui material dan bentuk\./g, to: 'Mebel Kriya menghadirkan furniture berkualitas dengan sentuhan keahlian pengrajin Indonesia, menggabungkan desain modern, material pilihan, dan pengerjaan yang presisi untuk menciptakan ruang yang nyaman dan elegan.' }
]);

// 7. components/product-detail/ProductCTA.tsx
replaceInFile('c:/MEBEL/components/product-detail/ProductCTA.tsx', [
  { from: /Mebel Jepara/g, to: 'Mebel Kriya' }
]);

// 8. components/features/produk/ProductCard.tsx
replaceInFile('c:/MEBEL/components/features/produk/ProductCard.tsx', [
  { from: /Mebel Jepara/g, to: 'Mebel Kriya' }
]);

// 9. components/features/Testimonials.tsx
replaceInFile('c:/MEBEL/components/features/Testimonials.tsx', [
  { from: /Luxe Interiors/g, to: 'Mebel Kriya' }
]);

// 10. components/features/FaqMapSection.tsx
replaceInFile('c:/MEBEL/components/features/FaqMapSection.tsx', [
  { from: /Studio Mebel Jepara/g, to: 'Studio Mebel Kriya' }
]);

// 11. components/contact/ContactMapSocial.tsx
replaceInFile('c:/MEBEL/components/contact/ContactMapSocial.tsx', [
  { from: /@luxe_interiors/g, to: '@mebel_kriya' },
  { from: /LuxeStudio_Live/g, to: 'MebelKriya_Live' }
]);

console.log('Refactoring complete.');
