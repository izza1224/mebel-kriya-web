"use client";

import React, { useState, useEffect } from "react";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/config/firebase";
import { SiteInformation } from "@/types/firebase";
import { Loader2, Save, MapPin, Share2, Clock, Phone } from "lucide-react";

export default function SettingsAdminPage() {
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const [formData, setFormData] = useState<SiteInformation>({
    operationalHours: {
      senin: "", selasa: "", rabu: "", kamis: "", jumat: "", sabtu: "", minggu: ""
    },
    location: "",
    whatsapp: "",
    email: "",
    instagram: "",
    tiktok: "",
    googleMapsEmbed: "",
    googleMapsLink: "",
    updatedAt: 0,
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    if (!db) return;
    try {
      const docRef = doc(db, "site_information", "contact");
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data() as SiteInformation;
        setFormData({
          ...formData,
          ...data,
          operationalHours: {
            ...formData.operationalHours,
            ...(data.operationalHours || {}),
          }
        });
      }
    } catch (error) {
      console.error("Error fetching settings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, section?: 'operationalHours') => {
    const { name, value } = e.target;
    if (section === 'operationalHours') {
      setFormData(prev => ({
        ...prev,
        operationalHours: {
          ...prev.operationalHours,
          [name]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db) return;
    setIsSubmitting(true);
    setSuccessMsg("");

    try {
      await setDoc(doc(db, "site_information", "contact"), {
        ...formData,
        updatedAt: serverTimestamp(),
      });
      setSuccessMsg("Pengaturan berhasil disimpan!");
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (error) {
      console.error("Error saving settings:", error);
      alert("Gagal menyimpan pengaturan.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary-stitch" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-display-lg text-primary-stitch">Pengaturan Website</h1>
        <p className="text-on-surface-variant font-body-md mt-2">Kelola informasi kontak, sosial media, jam operasional, dan lokasi peta Anda.</p>
      </div>

      {successMsg && (
        <div className="mb-6 bg-green-50 text-green-700 p-4 rounded-xl border border-green-200 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
          <p className="font-medium">{successMsg}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Kontak Utama */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-outline-variant/30">
          <div className="flex items-center gap-3 mb-6 border-b border-outline-variant/30 pb-4">
            <Phone className="w-5 h-5 text-tertiary" />
            <h2 className="text-xl font-display-lg text-primary-stitch">Kontak Utama</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">Nomor WhatsApp</label>
              <input name="whatsapp" value={formData.whatsapp} onChange={handleChange} type="text" className="w-full px-4 py-2.5 border border-outline-variant rounded-xl focus:ring-2 focus:ring-tertiary outline-none" placeholder="6281234567890" />
              <p className="text-xs text-outline mt-1">*Awali dengan 62 tanpa tanda + atau spasi.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">Alamat Email</label>
              <input name="email" value={formData.email} onChange={handleChange} type="email" className="w-full px-4 py-2.5 border border-outline-variant rounded-xl focus:ring-2 focus:ring-tertiary outline-none" placeholder="hello@mebelkriya.com" />
            </div>
          </div>
        </div>

        {/* Sosial Media */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-outline-variant/30">
          <div className="flex items-center gap-3 mb-6 border-b border-outline-variant/30 pb-4">
            <Share2 className="w-5 h-5 text-tertiary" />
            <h2 className="text-xl font-display-lg text-primary-stitch">Sosial Media</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">Instagram (URL / Username)</label>
              <input name="instagram" value={formData.instagram} onChange={handleChange} type="text" className="w-full px-4 py-2.5 border border-outline-variant rounded-xl focus:ring-2 focus:ring-tertiary outline-none" placeholder="https://instagram.com/..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">TikTok (URL / Username)</label>
              <input name="tiktok" value={formData.tiktok} onChange={handleChange} type="text" className="w-full px-4 py-2.5 border border-outline-variant rounded-xl focus:ring-2 focus:ring-tertiary outline-none" placeholder="https://tiktok.com/..." />
            </div>
          </div>
        </div>

        {/* Jam Operasional */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-outline-variant/30">
          <div className="flex items-center gap-3 mb-6 border-b border-outline-variant/30 pb-4">
            <Clock className="w-5 h-5 text-tertiary" />
            <h2 className="text-xl font-display-lg text-primary-stitch">Jam Operasional</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu'].map((day) => (
              <div key={day}>
                <label className="block text-sm font-medium text-on-surface mb-2 capitalize">{day}</label>
                <input 
                  name={day} 
                  value={formData.operationalHours[day as keyof typeof formData.operationalHours]} 
                  onChange={(e) => handleChange(e, 'operationalHours')} 
                  type="text" 
                  className="w-full px-4 py-2.5 border border-outline-variant rounded-xl focus:ring-2 focus:ring-tertiary outline-none" 
                  placeholder="08.00 - 17.00 / Tutup" 
                />
              </div>
            ))}
          </div>
        </div>

        {/* Google Maps */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-outline-variant/30">
          <div className="flex items-center gap-3 mb-6 border-b border-outline-variant/30 pb-4">
            <MapPin className="w-5 h-5 text-tertiary" />
            <h2 className="text-xl font-display-lg text-primary-stitch">Lokasi & Peta (Google Maps)</h2>
          </div>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">Alamat Lengkap</label>
              <input name="location" value={formData.location} onChange={handleChange} type="text" className="w-full px-4 py-2.5 border border-outline-variant rounded-xl focus:ring-2 focus:ring-tertiary outline-none" placeholder="Jepara, Jawa Tengah" />
            </div>
            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">Tautan (Link) Google Maps</label>
              <input name="googleMapsLink" value={formData.googleMapsLink} onChange={handleChange} type="url" className="w-full px-4 py-2.5 border border-outline-variant rounded-xl focus:ring-2 focus:ring-tertiary outline-none" placeholder="https://maps.app.goo.gl/..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">Embed URL (Iframe src)</label>
              <input name="googleMapsEmbed" value={formData.googleMapsEmbed} onChange={handleChange} type="url" className="w-full px-4 py-2.5 border border-outline-variant rounded-xl focus:ring-2 focus:ring-tertiary outline-none" placeholder="https://www.google.com/maps/embed?..." />
              <p className="text-xs text-outline mt-2 leading-relaxed">
                *Hanya masukkan link URL yang ada di dalam <strong>src="..."</strong> dari kode embed Iframe Google Maps Anda.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4 pb-12">
          <button type="submit" disabled={isSubmitting} className="bg-primary-stitch text-white px-8 py-3 rounded-xl font-medium hover:bg-primary-stitch/90 flex items-center gap-3 transition-colors shadow-lg shadow-primary-stitch/20 disabled:opacity-70">
            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            <span>Simpan Pengaturan</span>
          </button>
        </div>

      </form>
    </div>
  );
}
