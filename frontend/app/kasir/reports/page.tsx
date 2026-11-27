"use client";

import React from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function KasirReportsPage() {
  return (
    <AppLayout
      title="Laporan Kas Harian"
      role="kasir"
      roleName="Kasir / Billing Staff"
      userName="Dewi Anggraini"
      userInitial="DA"
      active="reports"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">BUKU KAS &amp; SETORAN</span>
          <h1>Laporan Kas &amp; Pembukuan Harian</h1>
          <p>Rekapitulasi total penerimaan kas, transaksi per metode, dan rekonsiliasi uang fisik.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            <Icon name="printer" size={15} /> Cetak Rekap Kas
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-5">
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Total Kas Tunai Fisik</span>
          <strong className="text-2xl font-bold my-1 block text-[#174f49]">Rp 1.450.000</strong>
          <small className="text-[#236b63] font-bold">Siap disetor / brankas</small>
        </div>
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Penerimaan QRIS</span>
          <strong className="text-2xl font-bold my-1 block text-[#174f49]">Rp 2.150.000</strong>
          <small className="text-[#236b63] font-bold">Masuk rekening penampung</small>
        </div>
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">EDC &amp; Transfer Bank</span>
          <strong className="text-2xl font-bold my-1 block text-[#174f49]">Rp 1.250.000</strong>
          <small className="text-[#236b63] font-bold">BCA &amp; Mandiri</small>
        </div>
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Total Penerimaan Hari Ini</span>
          <strong className="text-2xl font-bold my-1 block text-[#236b63]">Rp 4.850.000</strong>
          <small className="text-[#236b63] font-bold">18 Transaksi Berhasil</small>
        </div>
      </div>
    </AppLayout>
  );
}

