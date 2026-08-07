"use client";

import React, { useState, useEffect } from "react";
import { Product } from "@/types/firebase";
import { useProducts } from "@/hooks/useProducts";
import { addProduct, updateProduct, deleteProduct } from "@/services/firebase/products";
import { Loader2, Plus, Edit2, Trash2, Image as ImageIcon, X, Upload } from "lucide-react";
import { storage } from "@/config/firebase";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

export default function ProductsAdminPage() {
  const { products, loading, refreshProducts } = useProducts();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [series, setSeries] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [dimPanjang, setDimPanjang] = useState("");
  const [dimLebar, setDimLebar] = useState("");
  const [dimTinggi, setDimTinggi] = useState("");
  const [maintenance, setMaintenance] = useState("");
  
  const [specRangka, setSpecRangka] = useState("");
  const [specMaterial, setSpecMaterial] = useState("");
  const [specFinishing, setSpecFinishing] = useState("");
  const [specKapasitas, setSpecKapasitas] = useState("");
  const [specProduksi, setSpecProduksi] = useState("");
  const [specGaransi, setSpecGaransi] = useState("");

  const [mainImageUrl, setMainImageUrl] = useState("");
  const [mainImageAlt, setMainImageAlt] = useState("");
  const [galleryImages, setGalleryImages] = useState<{url: string, alt: string}[]>([]);
  const [features, setFeatures] = useState<{title: string, content: string}[]>([]);
  
  const [isFeatured, setIsFeatured] = useState(false);
  const [isPublished, setIsPublished] = useState(true);
  const [order, setOrder] = useState(1);

  const handleOpenForm = (product?: Product) => {
    if (product) {
      setEditingId(product.id);
      setName(product.name);
      setCategory(product.category);
      setSeries(product.series || "");
      setDescription(product.description);
      setPrice(product.price ? product.price.replace(/\D/g, "") : "");
      
      setMainImageUrl(product.images.main.url);
      setMainImageAlt(product.images.main.alt);
      setGalleryImages(product.images.gallery || []);
      
      setSpecRangka(product.specs?.find(s => s.icon === "forest")?.value || "");
      setSpecMaterial(product.specs?.find(s => s.icon === "texture")?.value || "");
      setSpecFinishing(product.specs?.find(s => s.icon === "brush")?.value || "");
      setSpecKapasitas(product.specs?.find(s => s.icon === "users")?.value || "");
      setSpecProduksi(product.specs?.find(s => s.icon === "schedule")?.value || "");
      setSpecGaransi(product.specs?.find(s => s.icon === "verified")?.value || "");
      
      const dimFeature = product.features?.find(f => f.title === "Dimensi");
      if (dimFeature) {
        setDimPanjang(dimFeature.content.find(c => c.startsWith("Panjang:"))?.replace(/\D/g, "") || "");
        setDimLebar(dimFeature.content.find(c => c.startsWith("Lebar:"))?.replace(/\D/g, "") || "");
        setDimTinggi(dimFeature.content.find(c => c.startsWith("Tinggi:"))?.replace(/\D/g, "") || "");
      } else {
        setDimPanjang(""); setDimLebar(""); setDimTinggi("");
      }

      const maintFeature = product.features?.find(f => f.title === "Perawatan");
      setMaintenance(maintFeature ? maintFeature.content.join("\n") : "");

      const otherFeatures = product.features?.filter(f => f.title !== "Dimensi" && f.title !== "Perawatan").map(f => ({
        title: f.title,
        content: f.content.join("\n")
      })) || [];
      setFeatures(otherFeatures);
      
      setIsFeatured(product.isFeatured || false);
      setIsPublished(product.isPublished);
      setOrder(product.order);
    } else {
      setEditingId(null);
      setName("");
      setCategory("");
      setSeries("");
      setDescription("");
      setPrice("");
      setDimPanjang("");
      setDimLebar("");
      setDimTinggi("");
      setMaintenance("");
      setSpecRangka("");
      setSpecMaterial("");
      setSpecFinishing("");
      setSpecKapasitas("");
      setSpecProduksi("");
      setSpecGaransi("");
      setMainImageUrl("");
      setMainImageAlt("");
      setGalleryImages([]);
      setFeatures([]);
      setIsFeatured(false);
      setIsPublished(true);
      setOrder(products.length + 1);
    }
    setIsFormOpen(true);
  };

  const generateSlug = (str: string) => {
    return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, isMain: boolean, index?: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(10); // Indicate starting

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      
      reader.onload = (event) => {
        const img = new window.Image();
        img.src = event.target?.result as string;
        
        img.onload = () => {
          setUploadProgress(50);
          const canvas = document.createElement("canvas");
          const MAX_SIZE = 800;
          let width = img.width;
          let height = img.height;
          
          if (width > height) {
            if (width > MAX_SIZE) {
              height *= MAX_SIZE / width;
              width = MAX_SIZE;
            }
          } else {
            if (height > MAX_SIZE) {
              width *= MAX_SIZE / height;
              height = MAX_SIZE;
            }
          }
          
          canvas.width = width;
          canvas.height = height;
          
          const ctx = canvas.getContext("2d");
          ctx?.drawImage(img, 0, 0, width, height);
          
          const compressedBase64 = canvas.toDataURL("image/webp", 0.7);
          const sizeInBytes = compressedBase64.length * 0.75;
          if (sizeInBytes > 700000) {
            alert("Gambar terlalu kompleks dan besar walau sudah dikompres. Pertimbangkan menggunakan URL gambar eksternal.");
          }
          
          setUploadProgress(100);
          
          if (isMain) {
            setMainImageUrl(compressedBase64);
          } else if (index !== undefined) {
            updateGalleryImage(index, "url", compressedBase64);
          }
          
          setIsUploading(false);
          setUploadProgress(0);
        };
      };
      
      reader.onerror = () => {
        alert("Gagal membaca file gambar.");
        setIsUploading(false);
      };
    } catch (error) {
      console.error("Compression failed:", error);
      alert("Terjadi kesalahan saat memproses gambar.");
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const finalPrice = price ? "Rp " + new Intl.NumberFormat("id-ID").format(Number(price.replace(/\D/g, ""))) : "";
      
      const finalFeatures = features.filter(f => f.title.trim() !== "").map(f => ({
        title: f.title,
        content: f.content.split("\n").filter(c => c.trim() !== "")
      }));

      if (dimPanjang || dimLebar || dimTinggi) {
        const dimContent = [];
        if (dimPanjang) dimContent.push(`Panjang: ${dimPanjang} cm`);
        if (dimLebar) dimContent.push(`Lebar: ${dimLebar} cm`);
        if (dimTinggi) dimContent.push(`Tinggi: ${dimTinggi} cm`);
        finalFeatures.unshift({ title: "Dimensi", content: dimContent });
      }

      if (maintenance) {
        finalFeatures.push({ title: "Perawatan", content: maintenance.split("\n").filter(c => c.trim() !== "") });
      }

      const finalSpecs = [];
      if (specRangka) finalSpecs.push({ icon: "forest", label: "Rangka", value: specRangka });
      if (specMaterial) finalSpecs.push({ icon: "texture", label: "Bahan", value: specMaterial });
      if (specFinishing) finalSpecs.push({ icon: "brush", label: "Finishing", value: specFinishing });
      if (specKapasitas) finalSpecs.push({ icon: "users", label: "Kapasitas", value: specKapasitas });
      if (specProduksi) finalSpecs.push({ icon: "schedule", label: "Produksi", value: specProduksi });
      if (specGaransi) finalSpecs.push({ icon: "verified", label: "Garansi", value: specGaransi });

      const productData = {
        name,
        category,
        subcategory: category, // Gunakan kategori saja
        series,
        description,
        price: finalPrice,
        images: {
          main: { url: mainImageUrl, alt: mainImageAlt || name },
          gallery: galleryImages.filter(g => g.url.trim() !== ""),
        },
        specs: finalSpecs,
        features: finalFeatures,
        isFeatured,
        isPublished,
        order: Number(order),
      };

      if (editingId) {
        await updateProduct(editingId, productData);
      } else {
        const generatedId = generateSlug(name) + "-" + Date.now().toString().slice(-4);
        await addProduct({ ...productData, id: generatedId });
      }
      setIsFormOpen(false);
      refreshProducts();
    } catch (error) {
      console.error("Error saving product: ", error);
      alert("Gagal menyimpan data produk.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus produk ini?")) {
      try {
        await deleteProduct(id);
        refreshProducts();
      } catch (error) {
        console.error("Error deleting product: ", error);
        alert("Gagal menghapus produk.");
      }
    }
  };

  // Helper arrays
  const addGalleryImage = () => setGalleryImages([...galleryImages, { url: "", alt: "" }]);
  const updateGalleryImage = (index: number, field: "url"|"alt", val: string) => {
    const newArr = [...galleryImages];
    newArr[index][field] = val;
    setGalleryImages(newArr);
  };
  const removeGalleryImage = (index: number) => setGalleryImages(galleryImages.filter((_, i) => i !== index));

  const addFeature = () => setFeatures([...features, { title: "", content: "" }]);
  const updateFeature = (index: number, field: "title"|"content", val: string) => {
    const newArr = [...features];
    newArr[index][field] = val;
    setFeatures(newArr);
  };
  const removeFeature = (index: number) => setFeatures(features.filter((_, i) => i !== index));

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary-stitch" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-display-lg text-primary-stitch">Manajemen Produk</h1>
          <p className="text-on-surface-variant font-body-md mt-2">Kelola katalog produk, spesifikasi, dan gambar galeri.</p>
        </div>
        <button
          onClick={() => handleOpenForm()}
          className="bg-primary-stitch text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-stitch/90 flex items-center gap-2 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" /> Tambah Produk
        </button>
      </div>

      {isFormOpen && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-outline-variant/30 mb-8 max-h-[80vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-display-lg text-primary-stitch">
              {editingId ? "Edit Produk" : "Tambah Produk Baru"}
            </h2>
            <button onClick={() => setIsFormOpen(false)} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-5 h-5"/></button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Info Dasar */}
            <div className="space-y-4">
              <h3 className="font-bold border-b pb-2">Informasi Dasar</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Nama Produk</label>
                  <input required type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="contoh: Meja Makan Horizon" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Kategori</label>
                  <select required value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2 border rounded-lg bg-white">
                    <option value="">-- Pilih Kategori --</option>
                    <option value="Kursi">Kursi</option>
                    <option value="Meja">Meja</option>
                    <option value="Sofa">Sofa</option>
                    <option value="Lemari">Lemari</option>
                    <option value="Tempat Tidur">Tempat Tidur</option>
                    <option value="Dekorasi">Dekorasi</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Seri (Opsional)</label>
                  <input type="text" value={series} onChange={(e) => setSeries(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="contoh: Seri Scandinavian" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Harga (Opsional)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-[9px] text-gray-500 font-medium">Rp</span>
                    <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full pl-10 pr-3 py-2 border rounded-lg" placeholder="10000000" />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Hanya angka. Otomatis diformat saat disimpan.</p>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">Deskripsi</label>
                  <textarea required rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="Deskripsi lengkap produk..." />
                </div>
              </div>
            </div>

            {/* Gambar */}
            <div className="space-y-4">
              <h3 className="font-bold border-b pb-2">Gambar Produk</h3>
              {isUploading && (
                <div className="bg-blue-50 text-blue-700 p-3 rounded-lg text-sm flex items-center gap-2 mb-4">
                  <Loader2 className="w-4 h-4 animate-spin" /> Sedang memproses gambar... {Math.round(uploadProgress)}%
                </div>
              )}
              
              <div className="grid grid-cols-1 gap-4 bg-gray-50 p-4 rounded-lg border border-gray-100">
                <div>
                  <label className="block text-sm font-medium mb-2">Gambar Utama</label>
                  <div className="flex gap-4 items-center">
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={(e) => handleImageUpload(e, true)} 
                      disabled={isUploading}
                      className="hidden" 
                      id="upload-main-image" 
                    />
                    <label htmlFor="upload-main-image" className="cursor-pointer bg-white border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center gap-2">
                      <Upload className="w-4 h-4" /> Unggah Gambar
                    </label>
                    <span className="text-xs text-gray-400">Atau</span>
                    <input required type="url" value={mainImageUrl} onChange={(e) => setMainImageUrl(e.target.value)} className="flex-1 px-3 py-2 border rounded-lg text-sm" placeholder="Paste URL gambar langsung di sini (https://...)" />
                  </div>
                  {mainImageUrl && (
                    <div className="mt-3">
                      <img src={mainImageUrl} alt="Preview" className="h-32 rounded-lg object-cover border" />
                    </div>
                  )}
                </div>
              </div>
              
              <div className="mt-6">
                <div className="flex justify-between items-center mb-4">
                  <label className="block text-sm font-medium">Gambar Galeri (Angle Lain)</label>
                  <button type="button" onClick={addGalleryImage} className="text-sm bg-gray-100 px-3 py-1.5 rounded-lg hover:bg-gray-200 font-medium">+ Tambah Kolom Galeri</button>
                </div>
                {galleryImages.map((img, i) => (
                  <div key={i} className="flex gap-3 mb-3 items-center bg-gray-50 p-3 rounded-lg border border-gray-100">
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={(e) => handleImageUpload(e, false, i)} 
                      disabled={isUploading}
                      className="hidden" 
                      id={`upload-gallery-${i}`} 
                    />
                    <label htmlFor={`upload-gallery-${i}`} className="cursor-pointer bg-white border border-gray-300 p-2 rounded-lg hover:bg-gray-50" title="Unggah Gambar">
                      <Upload className="w-4 h-4" />
                    </label>
                    <input type="url" value={img.url} onChange={(e) => updateGalleryImage(i, "url", e.target.value)} className="flex-1 px-3 py-2 border rounded-lg text-sm" placeholder="URL Gambar Galeri" />
                    <button type="button" onClick={() => removeGalleryImage(i)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg"><Trash2 className="w-4 h-4"/></button>
                  </div>
                ))}
              </div>
            </div>

            {/* Spesifikasi Khusus */}
            <div className="space-y-4">
              <h3 className="font-bold border-b pb-2">Spesifikasi Singkat (Opsional)</h3>
              <p className="text-xs text-gray-500 mb-4">Kosongkan kolom yang tidak ingin ditampilkan di detail produk.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">1. Rangka</label>
                  <input type="text" value={specRangka} onChange={(e) => setSpecRangka(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="contoh: Solid Walnut" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">2. Bahan / Material</label>
                  <input type="text" value={specMaterial} onChange={(e) => setSpecMaterial(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="contoh: Beludru Premium" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">3. Finishing</label>
                  <input type="text" value={specFinishing} onChange={(e) => setSpecFinishing(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="contoh: Melamine Natural" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">4. Kapasitas / Ukuran</label>
                  <input type="text" value={specKapasitas} onChange={(e) => setSpecKapasitas(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="contoh: 3 Dudukan / King Size" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">5. Waktu Produksi</label>
                  <input type="text" value={specProduksi} onChange={(e) => setSpecProduksi(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="contoh: 4-6 Minggu" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">6. Garansi</label>
                  <input type="text" value={specGaransi} onChange={(e) => setSpecGaransi(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="contoh: 5 Tahun" />
                </div>
              </div>
            </div>

            {/* Dimensi Khusus */}
            <div className="space-y-4">
              <h3 className="font-bold border-b pb-2">Dimensi Produk (Opsional)</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <input type="number" value={dimPanjang} onChange={(e) => setDimPanjang(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="Panjang" />
                  <span className="absolute right-3 top-2 text-gray-400 text-sm">cm</span>
                </div>
                <div className="relative">
                  <input type="number" value={dimLebar} onChange={(e) => setDimLebar(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="Lebar" />
                  <span className="absolute right-3 top-2 text-gray-400 text-sm">cm</span>
                </div>
                <div className="relative">
                  <input type="number" value={dimTinggi} onChange={(e) => setDimTinggi(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="Tinggi" />
                  <span className="absolute right-3 top-2 text-gray-400 text-sm">cm</span>
                </div>
              </div>
            </div>

            {/* Perawatan Khusus */}
            <div className="space-y-4">
              <h3 className="font-bold border-b pb-2">Panduan Perawatan (Opsional)</h3>
              <div>
                <textarea rows={2} value={maintenance} onChange={(e) => setMaintenance(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="contoh: Bersihkan dengan kain lap yang lembap dan lembut..." />
              </div>
            </div>

            {/* Fitur / Rincian Tambahan */}
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b pb-2">
                <h3 className="font-bold">Informasi Lainnya (Opsional)</h3>
                <button type="button" onClick={addFeature} className="text-sm bg-gray-100 px-2 py-1 rounded hover:bg-gray-200">+ Tambah</button>
              </div>
              {features.map((feat, i) => (
                <div key={i} className="flex gap-2 items-start bg-gray-50 p-3 rounded-lg border">
                  <div className="flex-1 space-y-2">
                    <input type="text" value={feat.title} onChange={(e) => updateFeature(i, "title", e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="Judul (ex: Garansi)" />
                    <textarea rows={2} value={feat.content} onChange={(e) => updateFeature(i, "content", e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="Isi rincian..." />
                  </div>
                  <button type="button" onClick={() => removeFeature(i)} className="text-red-500 p-2"><Trash2 className="w-4 h-4"/></button>
                </div>
              ))}
            </div>

            {/* Setting Tambahan */}
            <div className="space-y-4">
              <h3 className="font-bold border-b pb-2">Pengaturan Tampilan</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Urutan Tampil</label>
                  <input required type="number" min="1" value={order} onChange={(e) => setOrder(Number(e.target.value))} className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div className="flex flex-col gap-4 justify-center mt-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} className="w-5 h-5 rounded border-outline-variant text-primary-stitch" />
                    <span className="text-sm font-medium">Jadikan Produk Unggulan (Tampil di Beranda)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} className="w-5 h-5 rounded border-outline-variant text-primary-stitch" />
                    <span className="text-sm font-medium">Publish (Aktif)</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
              <button type="button" onClick={() => setIsFormOpen(false)} className="px-6 py-3 border rounded-lg font-medium hover:bg-gray-50">Batal</button>
              <button type="submit" disabled={isSubmitting || isUploading} className="bg-primary-stitch text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-stitch/90 flex items-center gap-2 disabled:opacity-70">
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Simpan Produk"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tabel Produk */}
      <div className="bg-white rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-container-low text-on-surface-variant font-label-caps uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Foto</th>
                <th className="px-6 py-4">Nama Produk</th>
                <th className="px-6 py-4">Kategori</th>
                <th className="px-6 py-4">Harga</th>
                <th className="px-6 py-4 text-center">Beranda</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {products.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-on-surface-variant">
                    Belum ada data produk. Silakan tambah produk baru.
                  </td>
                </tr>
              ) : (
                products.map((item) => (
                  <tr key={item.id} className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="px-6 py-4">
                      {item.images?.main?.url ? (
                        <div className="w-12 h-12 rounded-lg bg-cover bg-center border" style={{ backgroundImage: `url(${item.images.main.url})` }} />
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-surface-variant flex items-center justify-center border">
                          <ImageIcon className="w-5 h-5 text-outline" />
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-primary-stitch">{item.name}</div>
                    </td>
                    <td className="px-6 py-4 text-on-surface-variant">{item.category}</td>
                    <td className="px-6 py-4 font-medium">{item.price || <span className="text-gray-400 italic">Tidak ada</span>}</td>
                    <td className="px-6 py-4 text-center">
                      {item.isFeatured ? (
                        <span className="px-2 py-1 rounded bg-yellow-100 text-yellow-800 text-xs font-medium">Unggulan</span>
                      ) : (
                        <span className="text-gray-300">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${item.isPublished ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {item.isPublished ? "Aktif" : "Draft"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => handleOpenForm(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
