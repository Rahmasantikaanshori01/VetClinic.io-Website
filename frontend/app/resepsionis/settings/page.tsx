"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function ResepsionisSettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout
      title="Pengaturan"
      role="resepsionis"
      roleName="Front Desk / Resepsionis"
      userName="Siti Nurhaliza"
      userInitial="SN"
      active="settings"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">PREFERENSI FRONT DESK</span>
          <h1>Pengaturan Perangkat &amp; Antrean</h1>
          <p>Konfigurasi printer label thermal Zebra dan pengaturan nomor antrean harian.</p>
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
        <h2 className="text-base font-bold text-[#174f49]">Printer Label Thermal</h2>
        <div className="field-grid">
          <div className="field">
            <label>Perangkat Printer Default</label>
            <select className="control">
              <option>Zebra ZD220 Thermal (USB001)</option>
              <option>Zebra ZD420 Network (192.168.1.150)</option>
            </select>
          </div>
          <div className="field">
            <label>Ukuran Label Bawaan</label>
            <select className="control">
              <option>50 × 25 mm</option>
              <option>60 × 30 mm</option>
              <option>80 × 40 mm</option>
            </select>
          </div>
        </div>
        <label className="check-row flex items-center gap-2">
          <input type="checkbox" defaultChecked className="accent-[#236b63]" />
          <span>Cetak barcode stiker otomatis setiap kali pasien baru berhasil didaftarkan</span>
        </label>
      </div>
    </AppLayout>
  );
}

