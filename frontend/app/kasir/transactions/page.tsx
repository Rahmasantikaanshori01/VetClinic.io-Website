"use client";

import React, { useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const invoices = [
  { no: "INV-2025-1020", pet: "Milo", owner: "Anisa Putri", date: "Hari Ini, 08:55", items: "Pemeriksaan Kulit + Obat Telinga", total: 375000, method: "Menunggu", status: "Menunggu" },
  { no: "INV-2025-1019", pet: "Coco", owner: "Budi Santoso", date: "Hari Ini, 09:40", items: "Vaksinasi Rabies + Nutri-Plus", total: 290000, method: "Menunggu", status: "Menunggu" },
  { no: "INV-2025-1018", pet: "Bella", owner: "Sari Wulandari", date: "Hari Ini, 10:20", items: "Check Up Rutin + Tetes", total: 160000, method: "QRIS", status: "Lunas" },
  { no: "INV-2025-1017", pet: "Rocky", owner: "Hendra Wijaya", date: "19 Okt 2025", items: "Scaling Karang Gigi", total: 450000, method: "Debit Mandiri", status: "Lunas" },
];

export default function KasirTransactionsPage() {
  const [filter, setFilter] = useState("");

  const filtered = invoices.filter(
    (inv) =>
      inv.no.toLowerCase().includes(filter.toLowerCase()) ||
      inv.pet.toLowerCase().includes(filter.toLowerCase()) ||
      inv.owner.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <AppLayout
      title="Transaksi Kasir"
      role="kasir"
      roleName="Kasir / Billing Staff"
      userName="Dewi Anggraini"
      userInitial="DA"
      active="transactions"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">TAGIHAN &amp; INVOICE</span>
          <h1>Daftar Transaksi Kasir</h1>
          <p>Seluruh invoice pasien rawat jalan, tindakan medis, dan pembelian obat apotek.</p>
        </div>
        <div className="page-actions">
          <Link href="/kasir/transactions/new" className="btn btn-primary">
            <Icon name="plus" size={15} /> Buat Tagihan Baru
          </Link>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-field">
          <Icon name="search" size={15} className="search-icon" />
          <input
            type="text"
            className="control"
            placeholder="Cari no invoice, pasien, atau pemilik..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>No. Invoice &amp; Waktu</th>
                <th>Pasien &amp; Pemilik</th>
                <th>Rincian Item</th>
                <th>Total (Rp)</th>
                <th>Metode Bayar</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv) => (
                <tr key={inv.no}>
                  <td>
                    <b className="text-[#236b63] font-mono">{inv.no}</b>
                    <small className="text-[#758783] block">{inv.date}</small>
                  </td>
                  <td>
                    <b>{inv.pet}</b>
                    <small className="text-[#758783] block">{inv.owner}</small>
                  </td>
                  <td>{inv.items}</td>
                  <td>
                    <b>Rp {inv.total.toLocaleString("id-ID")}</b>
                  </td>
                  <td>{inv.method}</td>
                  <td><Badge value={inv.status} /></td>
                  <td>
                    {inv.status === "Menunggu" ? (
                      <Link href="/kasir/payment" className="btn btn-primary sm">
                        Bayar
                      </Link>
                    ) : (
                      <Link href="/kasir/receipt" className="btn btn-secondary sm" title="Cetak Ulang Struk">
                        <Icon name="printer" size={14} /> Struk
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}

