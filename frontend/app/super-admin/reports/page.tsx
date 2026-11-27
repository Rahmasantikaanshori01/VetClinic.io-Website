"use client";

import React from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function SuperAdminReportsPage() {
  return (
    <AppLayout
      title="Laporan & Analitik Platform"
      role="super-admin"
      roleName="Super Admin"
      userName="Dina Maharani"
      userInitial="DM"
      active="reports"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">EKSEKUTIF ANALITIK</span>
          <h1>Laporan &amp; Statistik Ekosistem</h1>
          <p>Tinjauan performa platform, pertumbuhan mitra klinik, dan aktivitas kunjungan pasien nasional.</p>
        </div>
        <div className="page-actions">
          <select className="control w-auto">
            <option>Bulan Ini (Juni 2025)</option>
            <option>Kuartal 2 (2025)</option>
            <option>Tahun Berjalan (2025)</option>
          </select>
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            <Icon name="printer" size={15} /> Cetak Laporan PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Klinik Aktif Bergabung</span>
          <strong className="text-2xl font-bold font-['Manrope'] block my-1">48 Mitra</strong>
          <small className="text-[#236b63] font-bold">+18.5% dari tahun lalu</small>
        </div>
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Total Kunjungan Pasien</span>
          <strong className="text-2xl font-bold font-['Manrope'] block my-1">24.680</strong>
          <small className="text-[#236b63] font-bold">+8.2% bulan ini</small>
        </div>
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Tenaga Medis Aktif</span>
          <strong className="text-2xl font-bold font-['Manrope'] block my-1">320 Orang</strong>
          <small className="text-[#236b63] font-bold">184 Dokter • 136 Paramedis</small>
        </div>
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">SLA Platform Ketersediaan</span>
          <strong className="text-2xl font-bold font-['Manrope'] block my-1">99.98%</strong>
          <small className="text-[#236b63] font-bold">Memenuhi Target SLA</small>
        </div>
      </div>

      <div className="card p-5">
        <h2 className="text-base font-bold text-[#174f49] mb-4">Grafik Kunjungan &amp; Registrasi Mitra (2025)</h2>
        <div className="h-64 flex items-end gap-4 pt-8 pb-4 border-b border-[#e5ebe7]">
          {[
            { month: "Jan", visits: 1800, clinics: 38 },
            { month: "Feb", visits: 2100, clinics: 40 },
            { month: "Mar", visits: 2400, clinics: 42 },
            { month: "Apr", visits: 2900, clinics: 44 },
            { month: "Mei", visits: 3400, clinics: 46 },
            { month: "Jun", visits: 4100, clinics: 48 },
          ].map((bar, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-[11px] font-bold text-[#174f49]">{bar.visits}</span>
              <div
                className="w-full bg-[#236b63] rounded-t-lg transition-all"
                style={{ height: `${(bar.visits / 4500) * 160}px` }}
              ></div>
              <span className="text-xs text-[#758783] font-medium">{bar.month}</span>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}

