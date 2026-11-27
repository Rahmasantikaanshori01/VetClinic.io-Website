"use client";

import React from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function AdminKlinikReportsPage() {
  return (
    <AppLayout
      title="Laporan Klinik"
      role="admin-klinik"
      roleName="Admin Klinik"
      userName="drh. Hendra Wijaya"
      userInitial="HW"
      active="reports"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">LAPORAN &amp; KEUANGAN</span>
          <h1>Laporan Operasional &amp; Pendapatan Klinik</h1>
          <p>Rekapitulasi kunjungan pasien, tren layanan favorit, dan omset klinik.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            <Icon name="printer" size={15} /> Unduh Laporan PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Kunjungan Bulan Ini</span>
          <strong className="text-2xl font-bold my-1 block">418 Kunjungan</strong>
          <small className="text-[#236b63] font-bold">+12.4% dari bulan lalu</small>
        </div>
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Pasien Baru Terdaftar</span>
          <strong className="text-2xl font-bold my-1 block">54 Hewan</strong>
          <small className="text-[#236b63] font-bold">Kucing: 68% • Anjing: 32%</small>
        </div>
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Estimasi Omzet Klinik</span>
          <strong className="text-2xl font-bold my-1 block">Rp 58.420.000</strong>
          <small className="text-[#236b63] font-bold">Rata-rata Rp 139rb / transaksi</small>
        </div>
      </div>

      <div className="card p-5">
        <h2 className="text-base font-bold text-[#174f49] mb-4">Layanan Paling Sering Diambil</h2>
        <div className="space-y-3">
          {[
            { name: "Pemeriksaan Umum & Konsultasi", count: 184, percent: "44%" },
            { name: "Vaksinasi Hewan (Rabies & Core)", count: 96, percent: "23%" },
            { name: "Grooming & Mandi Sehat", count: 72, percent: "17%" },
            { name: "Tindakan Bedah & Sterilisasi", count: 42, percent: "10%" },
            { name: "Dental Scaling Gigi", count: 24, percent: "6%" },
          ].map((item, idx) => (
            <div key={idx} className="text-xs">
              <div className="flex justify-between mb-1">
                <b>{item.name}</b>
                <span className="text-[#758783]">{item.count} tindakan ({item.percent})</span>
              </div>
              <div className="w-full bg-[#f0f2ee] h-2 rounded-full overflow-hidden">
                <div className="bg-[#236b63] h-full" style={{ width: item.percent }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}

