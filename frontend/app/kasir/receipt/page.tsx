"use client";

import React, { useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function KasirReceiptPage() {
  const [waSent, setWaSent] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleSendWA = () => {
    setWaSent(true);
    setTimeout(() => setWaSent(false), 3000);
  };

  return (
    <AppLayout
      title="Struk Pembayaran"
      role="kasir"
      roleName="Kasir / Billing Staff"
      userName="Dewi Anggraini"
      userInitial="DA"
      active="transactions"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">BUKTI PEMBAYARAN RESMI</span>
          <h1>Struk Pembayaran Thermal 80mm</h1>
          <p>Preview nota resmi kasir VetClinic.io dan opsi kirim invoice digital via WhatsApp.</p>
        </div>
        <div className="page-actions">
          <Link href="/kasir/transactions" className="btn btn-secondary">
            Daftar Transaksi
          </Link>
          <Link href="/kasir/transactions/new" className="btn btn-primary">
            <Icon name="plus" size={15} /> Transaksi Baru
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Actions Column */}
        <div className="card p-6 lg:col-span-5 space-y-4">
          <h2 className="text-base font-bold text-[#174f49] border-b border-[#f0f2ee] pb-3">
            Opsi Cetak &amp; Kirim Struk
          </h2>

          <div className="space-y-3">
            <button
              type="button"
              className="btn btn-primary full justify-center"
              onClick={handlePrint}
            >
              <Icon name="printer" size={16} />
              <span>Cetak Struk Thermal Sekarang</span>
            </button>

            <button
              type="button"
              className="btn btn-secondary full justify-center text-xs"
              onClick={handleSendWA}
            >
              <Icon name="bell" size={15} />
              <span>Kirim Struk via WhatsApp Pemilik</span>
            </button>
          </div>

          {waSent && (
            <div className="p-3 bg-[#e1eee7] text-[#236b63] text-xs font-bold rounded-lg text-center">
              ✓ Struk digital berhasil dikirim ke WhatsApp Anisa Putri (0812-3456-7890)!
            </div>
          )}

          <div className="p-4 bg-[#f7f9f8] rounded-xl border border-[#e5ebe7] text-xs space-y-1">
            <p className="font-bold text-[#174f49]">Status Pembayaran:</p>
            <p className="text-[#236b63] font-bold">LUNAS • QRIS Dinamis</p>
            <p className="text-[#758783] text-[11px]">
              Telah dibukukan ke laporan kas harian dan stok obat apotek terpotong otomatis.
            </p>
          </div>
        </div>

        {/* 80mm Thermal Receipt Slip */}
        <div className="card p-6 lg:col-span-7 flex flex-col items-center justify-center bg-[#f2f4f2]">
          <div
            id="receipt-slip"
            className="w-80 bg-white p-6 rounded-lg shadow-md border border-[#d6dfda] font-mono text-xs space-y-4 text-[#263331]"
          >
            {/* Header */}
            <div className="text-center space-y-1 border-b border-dashed border-[#858c88] pb-3">
              <h3 className="text-base font-black tracking-tight text-[#174f49]">VETCLINIC.IO</h3>
              <p className="text-[11px] text-[#758783]">Klinik Hewan &amp; Instalasi Farmasi</p>
              <p className="text-[10px] text-[#758783]">Jl. Ir. H. Juanda No. 120, Dago, Bandung</p>
              <p className="text-[10px] text-[#758783]">Telp: (022) 250-1234 / WA: 0812-7788-9900</p>
            </div>

            {/* Meta */}
            <div className="text-[11px] space-y-1 border-b border-dashed border-[#858c88] pb-3">
              <div className="flex justify-between">
                <span>No. Invoice:</span>
                <span className="font-bold">INV-2025-1020</span>
              </div>
              <div className="flex justify-between">
                <span>Waktu:</span>
                <span>20/10/2025 09:40 WIB</span>
              </div>
              <div className="flex justify-between">
                <span>Kasir:</span>
                <span>Dewi Anggraini</span>
              </div>
              <div className="flex justify-between">
                <span>Pasien:</span>
                <span>Milo (Kucing Persia)</span>
              </div>
              <div className="flex justify-between">
                <span>Pemilik:</span>
                <span>Anisa Putri</span>
              </div>
            </div>

            {/* Line items */}
            <div className="space-y-1.5 border-b border-dashed border-[#858c88] pb-3 text-[11px]">
              <div className="flex justify-between">
                <span>1x Konsultasi Dokter</span>
                <span>Rp 85.000</span>
              </div>
              <div className="flex justify-between">
                <span>1x Ear Flushing Telinga</span>
                <span>Rp 50.000</span>
              </div>
              <div className="flex justify-between">
                <span>1x Ivermectin Ear Drop</span>
                <span>Rp 65.000</span>
              </div>
              <div className="flex justify-between">
                <span>1x Amoxicillin Drop 15ml</span>
                <span>Rp 45.000</span>
              </div>
              <div className="flex justify-between">
                <span>1x Nutri-Plus Gel</span>
                <span>Rp 130.000</span>
              </div>
            </div>

            {/* Total */}
            <div className="space-y-1 text-[11px]">
              <div className="flex justify-between font-bold text-sm">
                <span>TOTAL:</span>
                <span>Rp 375.000</span>
              </div>
              <div className="flex justify-between">
                <span>Metode Bayar:</span>
                <span>QRIS Dinamis</span>
              </div>
              <div className="flex justify-between text-[#236b63] font-bold">
                <span>Status:</span>
                <span>LUNAS</span>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center text-[10px] text-[#758783] border-t border-dashed border-[#858c88] pt-3">
              <p>Terima kasih atas kepercayaan Anda.</p>
              <p>Semoga sahabat kecil lekas sembuh! 🐾</p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

