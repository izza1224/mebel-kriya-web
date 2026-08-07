"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Upload, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { TeamMember } from "@/types/firebase";
import { getTeamMembers, addTeamMember, updateTeamMember, deleteTeamMember } from "@/services/firebase/team";
import Image from "next/image";

export default function TeamAdminPage() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Form State
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [altText, setAltText] = useState("");
  const [order, setOrder] = useState(1);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    refreshTeamMembers();
  }, []);

  const refreshTeamMembers = async () => {
    setLoading(true);
    try {
      const data = await getTeamMembers();
      setTeamMembers(data);
    } catch (error) {
      console.error("Error loading team members: ", error);
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (str: string) => {
    return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  };

  const handleOpenForm = (member?: TeamMember) => {
    if (member) {
      setEditingId(member.id);
      setName(member.name);
      setRole(member.role);
      setImageUrl(member.imageUrl);
      setAltText(member.altText);
      setOrder(member.order);
      setIsActive(member.isActive);
    } else {
      setEditingId(null);
      setName("");
      setRole("");
      setImageUrl("");
      setAltText("");
      setOrder(teamMembers.length + 1);
      setIsActive(true);
    }
    setIsFormOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(10);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      
      reader.onload = (event) => {
        const img = new window.Image();
        img.src = event.target?.result as string;
        
        img.onload = () => {
          setUploadProgress(50);
          const canvas = document.createElement("canvas");
          const MAX_SIZE = 800; // Team photos don't need to be huge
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
          setUploadProgress(100);
          setImageUrl(compressedBase64);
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
      const memberData = {
        name,
        role,
        imageUrl,
        altText: altText || `${name} - ${role}`,
        order: Number(order),
        isActive,
      };

      if (editingId) {
        await updateTeamMember(editingId, memberData);
      } else {
        const generatedId = generateSlug(name) + "-" + Date.now().toString().slice(-4);
        await addTeamMember({ ...memberData, id: generatedId });
      }
      setIsFormOpen(false);
      refreshTeamMembers();
    } catch (error) {
      console.error("Error saving team member: ", error);
      alert("Gagal menyimpan data pengrajin.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus data kreator ini?")) {
      try {
        await deleteTeamMember(id);
        refreshTeamMembers();
      } catch (error) {
        console.error("Error deleting team member: ", error);
        alert("Gagal menghapus data kreator.");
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
          <h1 className="text-3xl font-display-lg text-primary-stitch">Sang Kreator</h1>
          <p className="text-on-surface-variant font-body-md mt-2">Kelola daftar seniman, desainer, dan pengrajin ahli Anda.</p>
        </div>
        <button
          onClick={() => handleOpenForm()}
          className="bg-primary-stitch text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-stitch/90 flex items-center gap-2 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" /> Tambah Kreator
        </button>
      </div>

      {isFormOpen && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-outline-variant/30 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-display-lg text-primary-stitch">
              {editingId ? "Edit Profil Kreator" : "Tambah Kreator Baru"}
            </h2>
            <button onClick={() => setIsFormOpen(false)} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-5 h-5"/></button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Nama Lengkap</label>
                <input required type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="contoh: Julian Thorne" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Jabatan / Peran</label>
                <input required type="text" value={role} onChange={(e) => setRole(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="contoh: Pengrajin Ahli" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium">Foto Profil</label>
              {isUploading && (
                <div className="bg-blue-50 text-blue-700 p-2 rounded-lg text-sm flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Mengompres gambar... {Math.round(uploadProgress)}%
                </div>
              )}
              <div className="flex gap-4 items-start">
                <div className="flex-1 space-y-3">
                  <div className="flex gap-3 items-center">
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageUpload} 
                      disabled={isUploading}
                      className="hidden" 
                      id="upload-team-image" 
                    />
                    <label htmlFor="upload-team-image" className="cursor-pointer bg-white border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center gap-2">
                      <Upload className="w-4 h-4" /> Pilih File Gambar
                    </label>
                    <span className="text-xs text-gray-400">Atau</span>
                    <input required type="url" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="flex-1 px-3 py-2 border rounded-lg text-sm" placeholder="Paste URL gambar langsung (https://...)" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-600">Alt Text (Untuk SEO)</label>
                    <input type="text" value={altText} onChange={(e) => setAltText(e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="Otomatis diisi nama & peran jika kosong" />
                  </div>
                </div>
                {imageUrl && (
                  <div className="w-32 h-40 shrink-0 relative rounded-lg overflow-hidden border">
                    {/* Menggunakan tag img standar untuk preview agar tidak crash saat URL belum selesai diketik */}
                    <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Urutan Tampil</label>
                <input required type="number" value={order} onChange={(e) => setOrder(Number(e.target.value))} className="w-full px-3 py-2 border rounded-lg" min="1" />
              </div>
              <div className="flex items-center gap-2 pt-6">
                <input type="checkbox" id="isActive" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-primary-stitch focus:ring-primary-stitch" />
                <label htmlFor="isActive" className="text-sm font-medium">Tampilkan di Halaman</label>
              </div>
            </div>
            
            <div className="flex justify-end pt-4">
              <button disabled={isSubmitting || isUploading} type="submit" className="bg-primary-stitch text-white px-6 py-2 rounded-lg font-medium hover:bg-primary-stitch/90 disabled:opacity-70 disabled:cursor-not-allowed">
                {isSubmitting ? "Menyimpan..." : "Simpan Profil"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant text-sm font-medium border-b border-outline-variant/30">
                <th className="p-4">Foto</th>
                <th className="p-4">Nama</th>
                <th className="p-4">Peran</th>
                <th className="p-4">Urutan</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {teamMembers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">
                    Belum ada data kreator/tim. Silakan tambah baru.
                  </td>
                </tr>
              ) : (
                teamMembers.map((member) => (
                  <tr key={member.id} className="border-b border-outline-variant/20 hover:bg-gray-50/50">
                    <td className="p-4">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-100 border">
                        <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover" />
                      </div>
                    </td>
                    <td className="p-4 font-medium text-primary-stitch">{member.name}</td>
                    <td className="p-4 text-gray-600">{member.role}</td>
                    <td className="p-4 text-gray-600">{member.order}</td>
                    <td className="p-4 text-center">
                      {member.isActive ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <CheckCircle className="w-3.5 h-3.5" /> Aktif
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          <XCircle className="w-3.5 h-3.5" /> Disembunyikan
                        </span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2">
                        <button onClick={() => handleOpenForm(member)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(member.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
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
