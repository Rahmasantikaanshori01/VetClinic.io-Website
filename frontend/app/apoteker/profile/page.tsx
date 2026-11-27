"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function ApotekerProfilePage() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout
      title="Profil Apoteker"
      role="apoteker"
      roleName="Apoteker Penanggung Jawab"
      userName="apt. Farhan Pratama, S.Farm."
      userInitial="FP"
      active="profile"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">AKUN TENAGA KEFARMASIAN</span>
          <h1>Profil Apoteker Penanggung Jawab</h1>
          <p>Informasi kredensial izin praktik apoteker (SIPA) dan data staf farmasi.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="card p-5 text-center">
          <div className="avatar-chip mx-auto my-3" style={{ width: "64px", height: "64px", fontSize: "24px" }}>
            FP
          </div>
          <h2 className="text-base font-bold text-[#174f49]">apt. Farhan Pratama, S.Farm.</h2>
          <p className="text-xs text-[#758783] mb-3">farhan@vetdago.com</p>
          <Badge tone="sage">Apoteker Penanggung Jawab</Badge>
          <div className="mt-4 pt-4 border-t border-[#f0f2ee] text-xs text-left space-y-2">
            <p>
              <span className="text-[#758783]">No. SIPA:</span> <b>19940812/SIPA_31.74/2023</b>
            </p>
            <p>
              <span className="text-[#758783]">No. STRA:</span> <b>19940812/STRA-ITB/2020</b>
            </p>
            <p>
              <span className="text-[#758783]">Status:</span> <b>Aktif Bertugas</b>
            </p>
          </div>
        </div>

        <div className="card p-5 md:col-span-2">
          <form onSubmit={handleSave} className="space-y-4">
            <h2 className="text-base font-bold text-[#174f49]">Data Pribadi</h2>
            <div className="field-grid">
              <div className="field">
                <label>Nama Lengkap &amp; Gelar</label>
                <input type="text" className="control" defaultValue="apt. Farhan Pratama, S.Farm." required />
              </div>
              <div className="field">
                <label>Email Staf</label>
                <input type="email" className="control" defaultValue="farhan@vetdago.com" required />
              </div>
              <div className="field">
                <label>No. SIPA</label>
                <input type="text" className="control" defaultValue="19940812/SIPA_31.74/2023" readOnly />
              </div>
              <div className="field">
                <label>No. HP / WhatsApp</label>
                <input type="text" className="control" defaultValue="0817-9900-1122" />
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

