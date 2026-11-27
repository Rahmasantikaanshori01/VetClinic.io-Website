"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function SuperAdminSettingsPage() {
  const [activeTab, setActiveTab] = useState("umum");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout
      title="Pengaturan Platform"
      role="super-admin"
      roleName="Super Admin"
      userName="Dina Maharani"
      userInitial="DM"
      active="settings"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">KONFIGURASI SISTEM</span>
          <h1>Pengaturan Global Platform</h1>
          <p>Konfigurasi kebijakan pendaftaran mitra, kuota akun, dan parameter operasional VetClinic.io.</p>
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

      <div className="tabs-parent">
        <div className="tabs">
          <button
            type="button"
            className={`tab-btn ${activeTab === "umum" ? "active" : ""}`}
            onClick={() => setActiveTab("umum")}
          >
            Umum &amp; Identitas
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "pendaftaran" ? "active" : ""}`}
            onClick={() => setActiveTab("pendaftaran")}
          >
            Kebijakan Pendaftaran Mitra
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "keamanan" ? "active" : ""}`}
            onClick={() => setActiveTab("keamanan")}
          >
            Kebijakan Keamanan
          </button>
        </div>

        {/* Tab Umum */}
        {activeTab === "umum" && (
          <div className="card space-y-4">
            <h2 className="text-base font-bold text-[#174f49]">Identitas &amp; Informasi Platform</h2>
            <div className="field-grid">
              <div className="field">
                <label>Nama Platform</label>
                <input type="text" className="control" defaultValue="VetClinic.io" />
              </div>
              <div className="field">
                <label>Slogan Platform</label>
                <input type="text" className="control" defaultValue="Healthy Pets, Happier Lives" />
              </div>
              <div className="field">
                <label>Email Kontak Dukungan</label>
                <input type="email" className="control" defaultValue="support@vetclinic.io" />
              </div>
              <div className="field">
                <label>Nomor Hotline Bantuan</label>
                <input type="text" className="control" defaultValue="+62 (22) 8776-5544" />
              </div>
            </div>
          </div>
        )}

        {/* Tab Pendaftaran */}
        {activeTab === "pendaftaran" && (
          <div className="card space-y-4">
            <h2 className="text-base font-bold text-[#174f49]">Aturan &amp; Verifikasi Klinik Baru</h2>
            <label className="check-row flex items-center gap-2">
              <input type="checkbox" defaultChecked className="accent-[#236b63]" />
              <span>Wajibkan upload Surat Izin Praktik Dokter Hewan (SIPH)</span>
            </label>
            <label className="check-row flex items-center gap-2">
              <input type="checkbox" defaultChecked className="accent-[#236b63]" />
              <span>Wajibkan verifikasi manual oleh Super Admin sebelum klinik dapat login</span>
            </label>
            <label className="check-row flex items-center gap-2">
              <input type="checkbox" defaultChecked className="accent-[#236b63]" />
              <span>Kirim email notifikasi otomatis saat pendaftaran masuk</span>
            </label>
          </div>
        )}

        {/* Tab Keamanan */}
        {activeTab === "keamanan" && (
          <div className="card space-y-4">
            <h2 className="text-base font-bold text-[#174f49]">Kebijakan Akses &amp; Enkripsi</h2>
            <div className="field-grid">
              <div className="field">
                <label>Kedaluwarsa Sesi Login (Menit)</label>
                <input type="number" className="control" defaultValue={120} />
              </div>
              <div className="field">
                <label>Batas Percobaan Login Salah</label>
                <input type="number" className="control" defaultValue={5} />
              </div>
            </div>
            <label className="check-row flex items-center gap-2">
              <input type="checkbox" defaultChecked className="accent-[#236b63]" />
              <span>Aktifkan audit log untuk seluruh aksi pengubahan data</span>
            </label>
          </div>
        )}
      </div>
    </AppLayout>
  );
}

