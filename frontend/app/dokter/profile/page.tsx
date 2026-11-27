"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function DokterProfilePage() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout
      title="Profil Dokter"
      role="dokter"
      roleName="Dokter Hewan"
      userName="Dr. Andi Pratama"
      userInitial="AP"
      active="profile"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">AKUN TENAGA MEDIS</span>
          <h1>Profil Dokter Hewan</h1>
          <p>Data profil klinis, nomor Surat Izin Praktik Hewan (SIPH), dan kredensial login.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="card p-5 text-center">
          <div className="avatar-chip mx-auto my-3" style={{ width: "64px", height: "64px", fontSize: "24px" }}>
            AP
          </div>
          <h2 className="text-base font-bold text-[#174f49]">drh. Andi Pratama, M.Si.</h2>
          <p className="text-xs text-[#758783] mb-3">andi@vetdago.com</p>
          <Badge tone="lavender">Dokter Hewan Praktik</Badge>
          <div className="mt-4 pt-4 border-t border-[#f0f2ee] text-xs text-left space-y-2">
            <p>
              <span className="text-[#758783]">No. SIPH:</span> <b>503/012/VET/2021</b>
            </p>
            <p>
              <span className="text-[#758783]">Spesialisasi:</span> <b>Bedah &amp; Penyakit Dalam</b>
            </p>
            <p>
              <span className="text-[#758783]">Status Praktik:</span> <b>Aktif</b>
            </p>
          </div>
        </div>

        <div className="card p-5 md:col-span-2">
          <form onSubmit={handleSave} className="space-y-4">
            <h2 className="text-base font-bold text-[#174f49]">Perbarui Data Pribadi</h2>
            <div className="field-grid">
              <div className="field">
                <label>Nama Lengkap &amp; Gelar</label>
                <input type="text" className="control" defaultValue="drh. Andi Pratama, M.Si." required />
              </div>
              <div className="field">
                <label>Email Praktik</label>
                <input type="email" className="control" defaultValue="andi@vetdago.com" required />
              </div>
              <div className="field">
                <label>No. SIPH</label>
                <input type="text" className="control" defaultValue="503/012/VET/2021" readOnly />
              </div>
              <div className="field">
                <label>WhatsApp / Kontak</label>
                <input type="text" className="control" defaultValue="0812-3344-5566" />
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

