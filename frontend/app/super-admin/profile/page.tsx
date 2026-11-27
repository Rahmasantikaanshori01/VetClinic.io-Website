"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function SuperAdminProfilePage() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout
      title="Profil Super Admin"
      role="super-admin"
      roleName="Super Admin"
      userName="Dina Maharani"
      userInitial="DM"
      active="profile"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">AKUN PENGGUNA</span>
          <h1>Profil Saya</h1>
          <p>Informasi kredensial dan preferensi akun Super Admin Anda.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="card p-5 text-center">
          <div className="avatar-chip mx-auto my-3" style={{ width: "64px", height: "64px", fontSize: "24px" }}>
            DM
          </div>
          <h2 className="text-base font-bold text-[#174f49]">Dina Maharani</h2>
          <p className="text-xs text-[#758783] mb-3">dina@vetclinic.io</p>
          <Badge tone="sage">Super Admin Platform</Badge>
          <div className="mt-4 pt-4 border-t border-[#f0f2ee] text-xs text-left space-y-2">
            <p>
              <span className="text-[#758783]">Status Akun:</span> <b>Aktif &amp; Terverifikasi</b>
            </p>
            <p>
              <span className="text-[#758783]">MFA:</span> <b>Diaktifkan (Google Auth)</b>
            </p>
            <p>
              <span className="text-[#758783]">Terakhir Login:</span> <b>Hari Ini, 08:30 WIB</b>
            </p>
          </div>
        </div>

        <div className="card p-5 md:col-span-2">
          <form onSubmit={handleSave} className="space-y-4">
            <h2 className="text-base font-bold text-[#174f49]">Perbarui Data Pribadi</h2>
            <div className="field-grid">
              <div className="field">
                <label>Nama Lengkap</label>
                <input type="text" className="control" defaultValue="Dina Maharani" required />
              </div>
              <div className="field">
                <label>Email Platform</label>
                <input type="email" className="control" defaultValue="dina@vetclinic.io" required />
              </div>
              <div className="field">
                <label>Nomor Telepon / WhatsApp</label>
                <input type="text" className="control" defaultValue="+62 812-3456-7890" />
              </div>
              <div className="field">
                <label>Jabatan Organisasi</label>
                <input type="text" className="control" defaultValue="Lead Platform Administrator" />
              </div>
            </div>

            <hr className="my-4 border-[#f0f2ee]" />

            <h2 className="text-base font-bold text-[#174f49]">Ubah Kata Sandi</h2>
            <div className="field-grid">
              <div className="field">
                <label>Kata Sandi Saat Ini</label>
                <input type="password" className="control" placeholder="••••••••" />
              </div>
              <div className="field">
                <label>Kata Sandi Baru</label>
                <input type="password" className="control" placeholder="Minimal 8 karakter" />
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

