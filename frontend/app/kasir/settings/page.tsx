"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function KasirSettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout
      title="Pengaturan Kasir"
      role="kasir"
      roleName="Kasir / Billing Staff"
      userName="Dewi Anggraini"
      userInitial="DA"
      active="settings"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">PREFERENSI POS</span>
          <h1>Pengaturan Kasir &amp; Printer Struk</h1>
          <p>Konfigurasi printer struk Epson TM-T82, footer struk, dan modal awal laci kas (cash drawer).</p>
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
        <h2 className="text-base font-bold text-[#174f49]">Printer Struk Thermal 80mm</h2>
        <div className="field-grid">
          <div className="field">
            <label>Model Printer POS</label>
            <select className="control">
              <option>Epson TM-T82 Thermal (USB) - 80mm</option>
              <option>Xprinter XP-58IIH (USB) - 58mm</option>
            </select>
          </div>
          <div className="field">
            <label>Modal Awal Kas Harian (Rp)</label>
            <input type="number" className="control" defaultValue={500000} />
          </div>
        </div>
        <div className="field">
          <label>Pesan Footer Struk</label>
          <input
            type="text"
            className="control"
            defaultValue="Terima kasih atas kunjungan Anda. Semoga sahabat kecil lekas sembuh! 🐾"
          />
        </div>
        <label className="check-row flex items-center gap-2">
          <input type="checkbox" defaultChecked className="accent-[#236b63]" />
          <span>Buka laci kasir (Cash Drawer) otomatis setiap transaksi tunai selesai</span>
        </label>
      </div>
    </AppLayout>
  );
}

