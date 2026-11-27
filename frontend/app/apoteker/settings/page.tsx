"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function ApotekerSettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout
      title="Pengaturan Farmasi"
      role="apoteker"
      roleName="Apoteker Penanggung Jawab"
      userName="apt. Farhan Pratama, S.Farm."
      userInitial="FP"
      active="settings"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">PREFERENSI INSTALASI FARMASI</span>
          <h1>Pengaturan Sistem Farmasi</h1>
          <p>Konfigurasi batas notifikasi stok minimum, aturan FEFO, dan printer etiket obat.</p>
        </div>
        <div className="page-actions">
          {saved && (
            <span className="text-xs text-[#236b63] font-bold py-1 px-3 bg-[#e1eee7] rounded-lg">
              ✓ Pengaturan disimpan!
            </span>
          )}
          <button type="button" className="btn btn-primary" onClick={handleSave}>
            <Icon name="check" size={15} /> Simpan Pengaturan
          </button>
        </div>
      </div>

      <div className="card p-5 space-y-4">
        <h2 className="text-base font-bold text-[#174f49]">Metode Pengeluaran &amp; Etiket</h2>
        <div className="field">
          <label>Metode Prioritas Pengeluaran Obat</label>
          <select className="control">
            <option>FEFO (First Expired, First Out) - Direkomendasikan Farmasi</option>
            <option>FIFO (First In, First Out)</option>
          </select>
        </div>
        <label className="check-row flex items-center gap-2">
          <input type="checkbox" defaultChecked className="accent-[#236b63]" />
          <span>Wajibkan input nomor batch fisik saat penyiapan obat resep dokter</span>
        </label>
        <label className="check-row flex items-center gap-2">
          <input type="checkbox" defaultChecked className="accent-[#236b63]" />
          <span>Kirim notifikasi ke kasir otomatis saat obat selesai diserahkan ke pemilik</span>
        </label>
      </div>
    </AppLayout>
  );
}

