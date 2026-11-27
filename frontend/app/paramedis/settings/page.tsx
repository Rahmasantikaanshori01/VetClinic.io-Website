"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function ParamedisSettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout
      title="Pengaturan"
      role="paramedis"
      roleName="Paramedis Veteriner"
      userName="Siti Rahmawati, A.Md.Vet."
      userInitial="SR"
      active="settings"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">PREFERENSI OPERASIONAL</span>
          <h1>Pengaturan Ruang Triage</h1>
          <p>Kalibrasi timbangan, batas suhu peringatan, dan preferensi kerja paramedis.</p>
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
        <h2 className="text-base font-bold text-[#174f49]">Peringatan Ambang Batas Suhu</h2>
        <div className="field-grid">
          <div className="field">
            <label>Batas Demam Kucing (°C)</label>
            <input type="number" step="0.1" className="control" defaultValue="39.5" />
          </div>
          <div className="field">
            <label>Batas Demam Anjing (°C)</label>
            <input type="number" step="0.1" className="control" defaultValue="39.2" />
          </div>
        </div>
        <label className="check-row flex items-center gap-2">
          <input type="checkbox" defaultChecked className="accent-[#236b63]" />
          <span>Beri tanda darurat otomatis bila frekuensi napas &gt; 40 / menit</span>
        </label>
      </div>
    </AppLayout>
  );
}

