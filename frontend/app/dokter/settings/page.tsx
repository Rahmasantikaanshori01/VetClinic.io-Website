"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function DokterSettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout
      title="Pengaturan"
      role="dokter"
      roleName="Dokter Hewan"
      userName="Dr. Andi Pratama"
      userInitial="AP"
      active="settings"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">PREFERENSI KLINIS</span>
          <h1>Pengaturan Ruang Dokter</h1>
          <p>Konfigurasi template rekam medis, template resep default, dan notifikasi.</p>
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
        <h2 className="text-base font-bold text-[#174f49]">Preferensi Pemeriksaan</h2>
        <label className="check-row flex items-center gap-2">
          <input type="checkbox" defaultChecked className="accent-[#236b63]" />
          <span>Tampilkan peringatan otomatis jika pasien memiliki riwayat alergi obat</span>
        </label>
        <label className="check-row flex items-center gap-2">
          <input type="checkbox" defaultChecked className="accent-[#236b63]" />
          <span>Sinkronkan hasil triage paramedis langsung ke form pemeriksaan awal</span>
        </label>
        <label className="check-row flex items-center gap-2">
          <input type="checkbox" defaultChecked className="accent-[#236b63]" />
          <span>Bunyikan notifikasi audio saat ada pasien baru tiba di antrean dokter</span>
        </label>
      </div>
    </AppLayout>
  );
}

