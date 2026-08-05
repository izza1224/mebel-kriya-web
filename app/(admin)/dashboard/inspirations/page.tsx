"use client";

import React, { useState, useEffect } from "react";
import { collection, query, orderBy, getDocs, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from "firebase/firestore";
import { db } from "@/config/firebase";
import { Inspiration } from "@/types/firebase";
import { Loader2, Plus, Edit2, Trash2, Image as ImageIcon } from "lucide-react";

export default function InspirationsAdminPage() {
  const [inspirations, setInspirations] = useState<Inspiration[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Interior");
  const [image, setImage] = useState("");
  const [order, setOrder] = useState(1);
  const [isActive, setIsActive] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchInspirations();
  }, []);

  const fetchInspirations = async () => {
    if (!db) return;
    try {
      const q = query(collection(db, "inspirations"), orderBy("order", "asc"));
      const querySnapshot = await getDocs(q);
      const data: Inspiration[] = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() } as Inspiration);
      });
      setInspirations(data);
    } catch (error) {
      console.error("Error fetching inspirations:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenForm = (inspiration?: Inspiration) => {
    if (inspiration) {
      setEditingId(inspiration.id);
      setTitle(inspiration.title);
      setCategory(inspiration.category);
      setImage(inspiration.image);
      setOrder(inspiration.order);
      setIsActive(inspiration.isActive);
    } else {
      setEditingId(null);
      setTitle("");
      setCategory("Interior");
      setImage("");
      setOrder(inspirations.length + 1);
      setIsActive(true);
    }
    setIsFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db) return;
    setIsSubmitting(true);

    try {
      const data = {
        title,
        category,
        image,
        order: Number(order),
        isActive,
        updatedAt: serverTimestamp(),
      };

      if (editingId) {
        await updateDoc(doc(db, "inspirations", editingId), data);
      } else {
        await addDoc(collection(db, "inspirations"), {
          ...data,
          createdAt: serverTimestamp(),
        });
      }
      setIsFormOpen(false);
      fetchInspirations();
    } catch (error) {
      console.error("Error saving document: ", error);
      alert("Gagal menyimpan data.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!db) return;
    if (window.confirm("Apakah Anda yakin ingin menghapus inspirasi ini?")) {
      try {
        await deleteDoc(doc(db, "inspirations", id));
        fetchInspirations();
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
          <h1 className="text-3xl font-display-lg text-primary-stitch">Inspirasi Interior</h1>
          <p className="text-on-surface-variant font-body-md mt-2">Kelola gambar inspirasi untuk galeri beranda.</p>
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
            {editingId ? "Edit Inspirasi" : "Tambah Inspirasi Baru"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-on-surface mb-1">Judul</label>
                <input required type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-1 focus:ring-tertiary" placeholder="Dapur Minimalis" />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface mb-1">Kategori</label>
                <input required type="text" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-1 focus:ring-tertiary" placeholder="Kitchen Set" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-on-surface mb-1">URL Gambar</label>
                <input required type="url" value={image} onChange={(e) => setImage(e.target.value)} className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-1 focus:ring-tertiary" placeholder="https://..." />
                <p className="text-xs text-outline mt-1">*Untuk saat ini, tempelkan link URL gambar secara manual.</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface mb-1">Urutan Tampil (Order)</label>
                <input required type="number" min="1" value={order} onChange={(e) => setOrder(Number(e.target.value))} className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-1 focus:ring-tertiary" />
              </div>
              <div className="flex items-center">
                <label className="flex items-center gap-2 cursor-pointer mt-6">
                  <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="w-5 h-5 rounded border-outline-variant text-primary-stitch focus:ring-primary-stitch" />
                  <span className="text-sm font-medium text-on-surface">Tampilkan (Aktif)</span>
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
                <th className="px-6 py-4">Gambar</th>
                <th className="px-6 py-4">Judul</th>
                <th className="px-6 py-4">Kategori</th>
                <th className="px-6 py-4 text-center">Urutan</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {inspirations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-on-surface-variant">
                    Belum ada data inspirasi.
                  </td>
                </tr>
              ) : (
                inspirations.map((item) => (
                  <tr key={item.id} className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="px-6 py-4">
                      {item.image ? (
                        <div className="w-16 h-12 rounded bg-cover bg-center" style={{ backgroundImage: `url(${item.image})` }} />
                      ) : (
                        <div className="w-16 h-12 rounded bg-surface-variant flex items-center justify-center">
                          <ImageIcon className="w-5 h-5 text-outline" />
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 font-medium text-primary-stitch">{item.title}</td>
                    <td className="px-6 py-4 text-on-surface-variant">{item.category}</td>
                    <td className="px-6 py-4 text-center text-on-surface-variant">{item.order}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${item.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {item.isActive ? "Aktif" : "Tidak Aktif"}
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
