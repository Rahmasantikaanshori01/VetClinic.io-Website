"use client";

import React from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function ApotekerReportsPage() {
  return (
    <AppLayout
      title="Laporan Farmasi"
      role="apoteker"
      roleName="Apoteker Penanggung Jawab"
      userName="apt. Farhan Pratama, S.Farm."
      userInitial="FP"
      active="reports"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">STATISTIK PENGELUARAN OBAT</span>
          <h1>Laporan Pemakaian Obat Farmasi</h1>
          <p>Rekapitulasi total resep dilayani, obat paling sering diresepkan, dan valuasi persediaan.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            <Icon name="printer" size={15} /> Cetak Laporan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Resep Dilayani Bulan Ini</span>
          <strong className="text-2xl font-bold my-1 block">342 Resep</strong>
          <small className="text-[#236b63] font-bold">100% verifikasi apoteker</small>
        </div>
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Total Item Obat Keluar</span>
          <strong className="text-2xl font-bold my-1 block">518 Sediaan</strong>
          <small className="text-[#236b63] font-bold">Antibiotik &amp; antiparasit dominan</small>
        </div>
        <div className="card p-4">
          <span className="text-xs text-[#758783] block">Nilai Valuasi Stok Gudang</span>
          <strong className="text-2xl font-bold my-1 block">Rp 42.150.000</strong>
          <small className="text-[#236b63] font-bold">Metode FIFO / FEFO</small>
        </div>
      </div>
    </AppLayout>
  );
}

