"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function ResepsionisProfilePage() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout
      title="Profil Resepsionis"
      role="resepsionis"
      roleName="Front Desk / Resepsionis"
      userName="Siti Nurhaliza"
      userInitial="SN"
      active="profile"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">AKUN PEGAWAI</span>
          <h1>Profil Resepsionis</h1>
          <p>Informasi profil kerja dan data kredensial staf meja resepsionis.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="card p-5 text-center">
          <div className="avatar-chip mx-auto my-3" style={{ width: "64px", height: "64px", fontSize: "24px" }}>
            SN
          </div>
          <h2 className="text-base font-bold text-[#174f49]">Siti Nurhaliza</h2>
          <p className="text-xs text-[#758783] mb-3">nurhaliza@vetdago.com</p>
          <Badge tone="yellow">Front Desk Officer</Badge>
          <div className="mt-4 pt-4 border-t border-[#f0f2ee] text-xs text-left space-y-2">
            <p>
              <span className="text-[#758783]">ID Staf:</span> <b>STF-FD-002</b>
            </p>
            <p>
              <span className="text-[#758783]">Status:</span> <b>Bertugas (Shift Pagi)</b>
            </p>
          </div>
        </div>

        <div className="card p-5 md:col-span-2">
          <form onSubmit={handleSave} className="space-y-4">
            <h2 className="text-base font-bold text-[#174f49]">Data Pegawai</h2>
            <div className="field-grid">
              <div className="field">
                <label>Nama Lengkap</label>
                <input type="text" className="control" defaultValue="Siti Nurhaliza" required />
              </div>
              <div className="field">
                <label>Email Staf</label>
                <input type="email" className="control" defaultValue="nurhaliza@vetdago.com" required />
              </div>
              <div className="field">
                <label>No. HP / WhatsApp</label>
                <input type="text" className="control" defaultValue="0816-5566-7788" />
              </div>
              <div className="field">
                <label>Penugasan Cabang</label>
                <input type="text" className="control" defaultValue="VetClinic Cabang Dago" readOnly />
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

