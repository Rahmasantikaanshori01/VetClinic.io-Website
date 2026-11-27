"use client";

import React from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function ResepsionisReportsPage() {
  return (
    <AppLayout
      title="Laporan Operasional"
      role="resepsionis"
      roleName="Front Desk / Resepsionis"
      userName="Siti Nurhaliza"
      userInitial="SN"
      active="reports"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">STATISTIK MEJA DEPAN</span>
          <h1>Laporan Operasional Front Desk</h1>
          <p>Rekapitulasi pendaftaran harian, waktu tunggu pasien, dan rasio kedatangan tepat waktu.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            <Icon name="printer" size={15} /> Unduh Laporan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Total Pasien Hari Ini</span>
          <strong className="text-2xl font-bold my-1 block">18 Pasien</strong>
          <small className="text-[#236b63] font-bold">12 terdaftar • 6 kontrol</small>
        </div>
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Rata-rata Waktu Tunggu</span>
          <strong className="text-2xl font-bold my-1 block">8.5 Menit</strong>
          <small className="text-[#236b63] font-bold">Standar layanan prima</small>
        </div>
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Check-In QR Mandiri</span>
          <strong className="text-2xl font-bold my-1 block">65%</strong>
          <small className="text-[#236b63] font-bold">Via Mobile App Pemilik</small>
        </div>
      </div>
    </AppLayout>
  );
}

