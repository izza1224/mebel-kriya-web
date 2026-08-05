"use client";

import React, { useState, useEffect } from "react";
import { collection, query, orderBy, getDocs, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from "firebase/firestore";
import { db } from "@/config/firebase";
import { Testimonial } from "@/types/firebase";
import { Loader2, Plus, Edit2, Trash2, User } from "lucide-react";

export default function TestimonialsAdminPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [photo, setPhoto] = useState("");
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  const [verified, setVerified] = useState(true);
  const [order, setOrder] = useState(1);
  const [isPublished, setIsPublished] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    if (!db) return;
    try {
      const q = query(collection(db, "testimonials"), orderBy("order", "asc"));
      const querySnapshot = await getDocs(q);
      const data: Testimonial[] = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() } as Testimonial);
      });
      setTestimonials(data);
    } catch (error) {
      console.error("Error fetching testimonials:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenForm = (testimonial?: Testimonial) => {
    if (testimonial) {
      setEditingId(testimonial.id);
      setName(testimonial.name);
      setCity(testimonial.city);
      setPhoto(testimonial.photo || "");
      setRating(testimonial.rating);
      setReview(testimonial.review);
      setVerified(testimonial.verified);
      setOrder(testimonial.order);
      setIsPublished(testimonial.isPublished);
    } else {
      setEditingId(null);
      setName("");
      setCity("");
      setPhoto("");
      setRating(5);
      setReview("");
      setVerified(true);
      setOrder(testimonials.length + 1);
      setIsPublished(true);
    }
    setIsFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db) return;
    setIsSubmitting(true);

    try {
      const data = {
        name,
        city,
        photo,
        rating: Number(rating),
        review,
        verified,
        order: Number(order),
        isPublished,
        updatedAt: serverTimestamp(),
      };

      if (editingId) {
        await updateDoc(doc(db, "testimonials", editingId), data);
      } else {
        await addDoc(collection(db, "testimonials"), {
          ...data,
          createdAt: serverTimestamp(),
        });
      }
      setIsFormOpen(false);
      fetchTestimonials();
    } catch (error) {
      console.error("Error saving document: ", error);
      alert("Gagal menyimpan data.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!db) return;
    if (window.confirm("Apakah Anda yakin ingin menghapus testimoni ini?")) {
      try {
        await deleteDoc(doc(db, "testimonials", id));
        fetchTestimonials();
      } catch (error) {
        console.error("Error deleting document: ", error);
        alert("Gagal menghapus data.");
      }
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
    <div>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-display-lg text-primary-stitch">Testimoni Pelanggan</h1>
          <p className="text-on-surface-variant font-body-md mt-2">Kelola ulasan dari pelanggan untuk ditampilkan di Beranda.</p>
        </div>
        <button
          onClick={() => handleOpenForm()}
          className="bg-primary-stitch text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-stitch/90 flex items-center gap-2 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" /> Tambah Baru
        </button>
      </div>

      {isFormOpen && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-outline-variant/30 mb-8">
          <h2 className="text-xl font-display-lg text-primary-stitch mb-6">
            {editingId ? "Edit Testimoni" : "Tambah Testimoni Baru"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-on-surface mb-1">Nama Pelanggan</label>
                <input required type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-1 focus:ring-tertiary" placeholder="Budi Santoso" />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface mb-1">Kota Asal</label>
                <input required type="text" value={city} onChange={(e) => setCity(e.target.value)} className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-1 focus:ring-tertiary" placeholder="Jakarta" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-on-surface mb-1">Ulasan</label>
                <textarea required rows={3} value={review} onChange={(e) => setReview(e.target.value)} className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-1 focus:ring-tertiary" placeholder="Tuliskan ulasan pelanggan di sini..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface mb-1">URL Foto (Opsional)</label>
                <input type="url" value={photo} onChange={(e) => setPhoto(e.target.value)} className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-1 focus:ring-tertiary" placeholder="https://..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface mb-1">Rating (1-5)</label>
                <input required type="number" min="1" max="5" value={rating} onChange={(e) => setRating(Number(e.target.value))} className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-1 focus:ring-tertiary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface mb-1">Urutan Tampil</label>
                <input required type="number" min="1" value={order} onChange={(e) => setOrder(Number(e.target.value))} className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-1 focus:ring-tertiary" />
              </div>
              <div className="flex flex-col gap-2 mt-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={verified} onChange={(e) => setVerified(e.target.checked)} className="w-5 h-5 rounded border-outline-variant text-primary-stitch focus:ring-primary-stitch" />
                  <span className="text-sm font-medium text-on-surface">Pembeli Terverifikasi</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} className="w-5 h-5 rounded border-outline-variant text-primary-stitch focus:ring-primary-stitch" />
                  <span className="text-sm font-medium text-on-surface">Publish (Tampilkan)</span>
                </label>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <button type="button" onClick={() => setIsFormOpen(false)} className="px-4 py-2 border border-outline-variant rounded-lg font-medium text-on-surface hover:bg-surface-container-low transition-colors">
                Batal
              </button>
              <button type="submit" disabled={isSubmitting} className="bg-primary-stitch text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-stitch/90 flex items-center gap-2 transition-colors disabled:opacity-70">
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Simpan"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-container-low text-on-surface-variant font-label-caps uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Foto</th>
                <th className="px-6 py-4">Nama</th>
                <th className="px-6 py-4">Rating</th>
                <th className="px-6 py-4 text-center">Urutan</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {testimonials.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-on-surface-variant">
                    Belum ada data testimoni.
                  </td>
                </tr>
              ) : (
                testimonials.map((item) => (
                  <tr key={item.id} className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="px-6 py-4">
                      {item.photo ? (
                        <div className="w-10 h-10 rounded-full bg-cover bg-center" style={{ backgroundImage: `url(${item.photo})` }} />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center">
                          <User className="w-5 h-5 text-outline" />
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-primary-stitch">{item.name}</div>
                      <div className="text-xs text-on-surface-variant">{item.city}</div>
                    </td>
                    <td className="px-6 py-4 text-yellow-500 font-bold">
                      {"★".repeat(item.rating)}{"☆".repeat(5 - item.rating)}
                    </td>
                    <td className="px-6 py-4 text-center text-on-surface-variant">{item.order}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${item.isPublished ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {item.isPublished ? "Published" : "Draft"}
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
