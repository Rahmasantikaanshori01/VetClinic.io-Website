"use client";

import React from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function DokterReportsPage() {
  return (
    <AppLayout
      title="Laporan Klinis"
      role="dokter"
      roleName="Dokter Hewan"
      userName="Dr. Andi Pratama"
      userInitial="AP"
      active="reports"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">STATISTIK KLINIS</span>
          <h1>Laporan Praktik Klinis Dokter</h1>
          <p>Rekapitulasi total pasien yang Anda periksa, diagnosis terbanyak, dan tindakan medis.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            <Icon name="printer" size={15} /> Cetak Laporan PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Pasien Ditangani Bulan Ini</span>
          <strong className="text-2xl font-bold my-1 block">184 Pasien</strong>
          <small className="text-[#236b63] font-bold">Rata-rata 8 pasien/hari</small>
        </div>
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Pemeriksaan Selesai</span>
          <strong className="text-2xl font-bold my-1 block">162 Rekam</strong>
          <small className="text-[#236b63] font-bold">98% rekam medis tuntas</small>
        </div>
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Tindakan Bedah Kecil</span>
          <strong className="text-2xl font-bold my-1 block">22 Tindakan</strong>
          <small className="text-[#236b63] font-bold">Sterilisasi, abses, jahit luka</small>
        </div>
      </div>
    </AppLayout>
  );
}

