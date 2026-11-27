"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function AdminKlinikSettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout
      title="Pengaturan Klinik"
      role="admin-klinik"
      roleName="Admin Klinik"
      userName="drh. Hendra Wijaya"
      userInitial="HW"
      active="settings"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">KONFIGURASI KLINIK</span>
          <h1>Pengaturan Cabang Klinik</h1>
          <p>Informasi profil cabang, alamat, kontak darurat, dan preferensi operasional.</p>
        </div>
        <div className="page-actions">
          {saved && (
            <span className="text-xs text-[#236b63] font-bold py-1 px-3 bg-[#e1eee7] rounded-lg">
              ✓ Pengaturan disimpan!
            </span>
          )}
          <button type="button" className="btn btn-primary" onClick={handleSave}>
            <Icon name="check" size={15} /> Simpan Perubahan
          </button>
        </div>
      </div>

      <div className="card p-5 space-y-4">
        <h2 className="text-base font-bold text-[#174f49]">Profil Klinik Terdaftar</h2>
        <div className="field-grid">
          <div className="field">
            <label>Nama Klinik</label>
            <input type="text" className="control" defaultValue="VetClinic Cabang Dago" />
          </div>
          <div className="field">
            <label>No. Registrasi Izin Klinik</label>
            <input type="text" className="control" defaultValue="REG-KL-2025-062" readOnly />
          </div>
          <div className="field">
            <label>Nomor Telepon Resepsionis</label>
            <input type="text" className="control" defaultValue="022-2501234" />
          </div>
          <div className="field">
            <label>WhatsApp Hotline Darurat</label>
            <input type="text" className="control" defaultValue="0812-7788-9900" />
          </div>
        </div>
        <div className="field">
          <label>Alamat Lengkap</label>
          <input
            type="text"
            className="control"
            defaultValue="Jl. Ir. H. Juanda No. 120, Dago, Coblong, Kota Bandung, Jawa Barat 40135"
          />
        </div>
      </div>
    </AppLayout>
  );
}

