"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function KasirProfilePage() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout
      title="Profil Kasir"
      role="kasir"
      roleName="Kasir / Billing Staff"
      userName="Dewi Anggraini"
      userInitial="DA"
      active="profile"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">AKUN PEGAWAI</span>
          <h1>Profil Kasir &amp; Billing Staff</h1>
          <p>Informasi profil kerja dan data kredensial staf kasir.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="card p-5 text-center">
          <div className="avatar-chip mx-auto my-3" style={{ width: "64px", height: "64px", fontSize: "24px" }}>
            DA
          </div>
          <h2 className="text-base font-bold text-[#174f49]">Dewi Anggraini</h2>
          <p className="text-xs text-[#758783] mb-3">dewi.kasir@vetdago.com</p>
          <Badge tone="pink">Kasir &amp; Billing Staff</Badge>
          <div className="mt-4 pt-4 border-t border-[#f0f2ee] text-xs text-left space-y-2">
            <p>
              <span className="text-[#758783]">ID Kasir:</span> <b>CSR-DGO-003</b>
            </p>
            <p>
              <span className="text-[#758783]">Shift Kerja:</span> <b>Pagi (08:00 - 16:00)</b>
            </p>
          </div>
        </div>

        <div className="card p-5 md:col-span-2">
          <form onSubmit={handleSave} className="space-y-4">
            <h2 className="text-base font-bold text-[#174f49]">Data Pegawai</h2>
            <div className="field-grid">
              <div className="field">
                <label>Nama Lengkap</label>
                <input type="text" className="control" defaultValue="Dewi Anggraini" required />
              </div>
              <div className="field">
                <label>Email Staf</label>
                <input type="email" className="control" defaultValue="dewi.kasir@vetdago.com" required />
              </div>
              <div className="field">
                <label>No. HP / WhatsApp</label>
                <input type="text" className="control" defaultValue="0818-4455-6677" />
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

