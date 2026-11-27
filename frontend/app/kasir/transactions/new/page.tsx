"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function KasirTransactionNewPage() {
  const router = useRouter();
  const [patient, setPatient] = useState("Milo (VC-0001) - Anisa Putri");
  const [items, setItems] = useState([
    { name: "Pemeriksaan Dokter & Konsultasi", category: "Jasa Klinis", price: 85000, qty: 1 },
    { name: "Pembersihan Telinga (Ear Flushing)", category: "Tindakan", price: 50000, qty: 1 },
    { name: "Ivermectin Ear Drop 10ml", category: "Obat Farmasi", price: 65000, qty: 1 },
    { name: "Amoxicillin Drop 15ml", category: "Obat Farmasi", price: 45000, qty: 1 },
  ]);

  const total = items.reduce((acc, curr) => acc + curr.price * curr.qty, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/kasir/payment");
  };

  return (
    <AppLayout
      title="Buat Tagihan Baru"
      role="kasir"
      roleName="Kasir / Billing Staff"
      userName="Dewi Anggraini"
      userInitial="DA"
      active="transaction-new"
    >
      <div className="mb-4">
        <Link href="/kasir/transactions" className="text-xs text-[#236b63] font-bold inline-flex items-center gap-1">
          <Icon name="arrow-left" size={13} /> Kembali ke Transaksi
        </Link>
      </div>

      <div className="page-header">
        <div>
          <span className="eyebrow">INPUT INVOICE KASIR</span>
          <h1>Buat Tagihan (Invoice) Baru</h1>
          <p>Input rincian biaya tindakan medis, jasa dokter, dan pembelian produk/obat kasir.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="card p-6 space-y-4">
          <h2 className="text-base font-bold text-[#174f49] border-b border-[#f0f2ee] pb-3">
            Informasi Pasien &amp; Tagihan
          </h2>
          <div className="field-grid">
            <div className="field">
              <label>Pilih Pasien Terdaftar *</label>
              <select className="control" value={patient} onChange={(e) => setPatient(e.target.value)}>
                <option>Milo (VC-0001) - Anisa Putri</option>
                <option>Coco (VC-0002) - Budi Santoso</option>
                <option>Bella (VC-0003) - Sari Wulandari</option>
              </select>
            </div>
            <div className="field">
              <label>Nomor Invoice Otomatis</label>
              <input type="text" className="control font-mono bg-[#f7f9f8]" defaultValue="INV-2025-1021" readOnly />
            </div>
          </div>
        </div>

        <div className="card p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-[#f0f2ee] pb-3">
            <h2 className="text-base font-bold text-[#174f49]">Rincian Layanan &amp; Produk</h2>
            <button
              type="button"
              className="btn btn-secondary sm"
              onClick={() =>
                setItems([
                  ...items,
                  { name: "Item Tambahan", category: "Produk Kasir", price: 25000, qty: 1 },
                ])
              }
            >
              <Icon name="plus" size={14} /> Tambah Item
            </button>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Nama Item / Layanan</th>
                  <th>Kategori</th>
                  <th>Harga (Rp)</th>
                  <th>Jumlah</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {items.map((it, idx) => (
                  <tr key={idx}>
                    <td><b>{it.name}</b></td>
                    <td>{it.category}</td>
                    <td>Rp {it.price.toLocaleString("id-ID")}</td>
                    <td>{it.qty}</td>
                    <td><b>Rp {(it.price * it.qty).toLocaleString("id-ID")}</b></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-4 border-t border-[#f0f2ee] flex justify-between items-center">
            <span className="text-sm font-bold text-[#758783]">Total Tagihan Invoice:</span>
            <span className="text-2xl font-black text-[#174f49]">Rp {total.toLocaleString("id-ID")}</span>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Link href="/kasir/transactions" className="btn btn-secondary">
            Batal
          </Link>
          <button type="submit" className="btn btn-primary">
            <Icon name="credit-card" size={15} /> Lanjut ke Konfirmasi Pembayaran
          </button>
        </div>
      </form>
    </AppLayout>
  );
}

