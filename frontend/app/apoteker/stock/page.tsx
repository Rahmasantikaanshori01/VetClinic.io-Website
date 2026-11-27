"use client";

import React, { useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const medicines = [
  { id: 1, name: "Ivermectin Ear Drop 10ml", category: "Antiparasit", stock: 3, min: 10, unit: "Botol", batch: "IVM-2024-B12", exp: "2026-08-30", status: "Stok Menipis" },
  { id: 2, name: "Amoxicillin Drop 15ml", category: "Antibiotik", stock: 6, min: 15, unit: "Botol", batch: "AMX-2025-004", exp: "2026-11-15", status: "Stok Menipis" },
  { id: 3, name: "Nutri-Plus Gel 120g", category: "Suplemen", stock: 35, min: 10, unit: "Tube", batch: "NPG-2025-004", exp: "2027-02-15", status: "Aman" },
  { id: 4, name: "Ketoconazole 200mg", category: "Antijamur", stock: 12, min: 20, unit: "Tablet", batch: "KTC-2023-01", exp: "2025-11-15", status: "Kadaluarsa" },
  { id: 5, name: "Tolfedine 20mg", category: "Antiinflamasi", stock: 75, min: 25, unit: "Tablet", batch: "TLF-2024-88", exp: "2027-06-20", status: "Aman" },
];

export default function ApotekerStockPage() {
  const [search, setSearch] = useState("");

  const filtered = medicines.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase()) ||
      m.batch.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout
      title="Manajemen Stok"
      role="apoteker"
      roleName="Apoteker Penanggung Jawab"
      userName="apt. Farhan Pratama, S.Farm."
      userInitial="FP"
      active="stock"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">INVENTORI FARMASI</span>
          <h1>Manajemen Stok Obat &amp; Batch</h1>
          <p>Daftar seluruh persediaan sediaan farmasi, nomor batch, dan tanggal kedaluwarsa.</p>
        </div>
        <div className="page-actions">
          <Link href="/apoteker/stock/risk" className="btn btn-secondary">
            <Icon name="shield" size={15} /> Peringatan Risiko
          </Link>
          <Link href="/apoteker/stock/add" className="btn btn-primary">
            <Icon name="plus" size={15} /> Penerimaan Stok Baru
          </Link>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-field">
          <Icon name="search" size={15} className="search-icon" />
          <input
            type="text"
            className="control"
            placeholder="Cari nama obat, batch, atau kategori..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nama Obat</th>
                <th>Kategori</th>
                <th>Stok / Satuan</th>
                <th>Batas Min</th>
                <th>No. Batch Fisik</th>
                <th>Kedaluwarsa (Exp)</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.id}>
                  <td>
                    <b>{m.name}</b>
                  </td>
                  <td>
                    <Badge tone="lavender">{m.category}</Badge>
                  </td>
                  <td>
                    <b className={m.stock <= m.min ? "text-[#d9534f]" : ""}>
                      {m.stock} {m.unit}
                    </b>
                  </td>
                  <td>{m.min} {m.unit}</td>
                  <td>
                    <code className="text-xs">{m.batch}</code>
                  </td>
                  <td>{m.exp}</td>
                  <td>
                    <Badge value={m.status} />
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

