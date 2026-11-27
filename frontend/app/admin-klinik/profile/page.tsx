"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function AdminKlinikProfilePage() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout
      title="Profil Admin Klinik"
      role="admin-klinik"
      roleName="Admin Klinik"
      userName="drh. Hendra Wijaya"
      userInitial="HW"
      active="profile"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">AKUN PENGGUNA</span>
          <h1>Profil Admin Klinik</h1>
          <p>Informasi kredensial dan data akun penanggung jawab cabang klinik.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="card p-5 text-center">
          <div className="avatar-chip mx-auto my-3" style={{ width: "64px", height: "64px", fontSize: "24px" }}>
            HW
          </div>
          <h2 className="text-base font-bold text-[#174f49]">drh. Hendra Wijaya</h2>
          <p className="text-xs text-[#758783] mb-3">hendra@vetdago.com</p>
          <Badge tone="peach">Admin Klinik &amp; Kepala Cabang</Badge>
          <div className="mt-4 pt-4 border-t border-[#f0f2ee] text-xs text-left space-y-2">
            <p>
              <span className="text-[#758783]">Cabang:</span> <b>VetClinic Dago</b>
            </p>
            <p>
              <span className="text-[#758783]">Status:</span> <b>Aktif</b>
            </p>
          </div>
        </div>

        <div className="card p-5 md:col-span-2">
          <form onSubmit={handleSave} className="space-y-4">
            <h2 className="text-base font-bold text-[#174f49]">Perbarui Data Pribadi</h2>
            <div className="field-grid">
              <div className="field">
                <label>Nama Lengkap</label>
                <input type="text" className="control" defaultValue="drh. Hendra Wijaya" required />
              </div>
              <div className="field">
                <label>Email</label>
                <input type="email" className="control" defaultValue="hendra@vetdago.com" required />
              </div>
              <div className="field">
                <label>No. HP</label>
                <input type="text" className="control" defaultValue="0812-3344-5566" />
              </div>
              <div className="field">
                <label>Jabatan</label>
                <input type="text" className="control" defaultValue="Kepala Cabang Dago" />
              </div>
            </div>

            {saved && (
              <div className="p-3 bg-[#e1eee7] text-[#236b63] text-xs font-bold rounded-lg">
                ✓ Profil berhasil diperbarui!
              </div>
            )}

            <button type="submit" className="btn btn-primary">
              <Icon name="check" size={15} /> Simpan Perubahan Profil
            </button>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}

