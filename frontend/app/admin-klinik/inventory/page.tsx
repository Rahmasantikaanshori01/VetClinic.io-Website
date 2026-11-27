"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const initialInventory = [
  { id: 1, name: "Amoxicillin Drop 15ml", category: "Antibiotik", stock: 5, min: 15, unit: "Botol", price: 45000, status: "Stok Menipis" },
  { id: 2, name: "Ivermectin Injeksi 50ml", category: "Antiparasit", stock: 2, min: 10, unit: "Vial", price: 125000, status: "Stok Menipis" },
  { id: 3, name: "Tolfedine Tablet 20mg", category: "Antiinflamasi", stock: 80, min: 20, unit: "Tablet", price: 18000, status: "Aman" },
  { id: 4, name: "Doxycycline Syrup 30ml", category: "Antibiotik", stock: 35, min: 10, unit: "Botol", price: 55000, status: "Aman" },
  { id: 5, name: "Vaksin Nobivac Tricat Trio", category: "Vaksin", stock: 24, min: 12, unit: "Dosis", price: 110000, status: "Aman" },
  { id: 6, name: "Vitamin Nutri-plus Gel", category: "Suplemen", stock: 40, min: 15, unit: "Tube", price: 85000, status: "Aman" },
];

export default function AdminKlinikInventoryPage() {
  const [items, setItems] = useState(initialInventory);
  const [search, setSearch] = useState("");

  const filtered = items.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase()) ||
    i.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout
      title="Inventori & Obat"
      role="admin-klinik"
      roleName="Admin Klinik"
      userName="drh. Hendra Wijaya"
      userInitial="HW"
      active="inventory"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">FARMASI &amp; PERSEDIAAN</span>
          <h1>Monitoring Persediaan Obat &amp; Medis</h1>
          <p>Pantau jumlah stok gudang farmasi klinik, batas minimum, dan harga per unit.</p>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-field">
          <Icon name="search" size={15} className="search-icon" />
          <input
            type="text"
            className="control"
            placeholder="Cari nama obat atau kategori..."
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
                <th>Nama Obat / Alkes</th>
                <th>Kategori</th>
                <th>Stok Saat Ini</th>
                <th>Batas Min</th>
                <th>Harga Satuan</th>
                <th>Status Stok</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>
                    <b>{item.name}</b>
                    <small className="text-[#758783] block">Satuan: {item.unit}</small>
                  </td>
                  <td>
                    <Badge tone="lavender">{item.category}</Badge>
                  </td>
                  <td>
                    <b className={item.stock <= item.min ? "text-[#d9534f]" : ""}>
                      {item.stock} {item.unit}
                    </b>
                  </td>
                  <td>{item.min} {item.unit}</td>
                  <td>Rp {item.price.toLocaleString("id-ID")}</td>
                  <td>
                    <Badge value={item.status} />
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

