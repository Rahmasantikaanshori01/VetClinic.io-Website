"use client";

import React from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const movements = [
  { date: "20 Okt 2025, 08:50", medicine: "Ivermectin Ear Drop 10ml", batch: "IVM-2024-B12", type: "Keluar (Resep)", qty: "-1 Botol", ref: "RX-2025-089 (Milo)", balance: 3 },
  { date: "20 Okt 2025, 09:35", medicine: "Nutri-Plus Gel 120g", batch: "NPG-2025-004", type: "Keluar (Resep)", qty: "-1 Tube", ref: "RX-2025-088 (Coco)", balance: 35 },
  { date: "19 Okt 2025, 14:20", medicine: "Tolfedine 20mg", batch: "TLF-2024-88", type: "Masuk (PO Supplier)", qty: "+50 Tablet", ref: "PO-MED-0441", balance: 75 },
];

export default function ApotekerStockMovementsPage() {
  return (
    <AppLayout
      title="Kartu Mutasi Stok"
      role="apoteker"
      roleName="Apoteker Penanggung Jawab"
      userName="apt. Farhan Pratama, S.Farm."
      userInitial="FP"
      active="movements"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">JEJAK LOGISTIK OBAT</span>
          <h1>Kartu Mutasi Stok Farmasi</h1>
          <p>Catatan arus masuk (pembelian) dan arus keluar (dispensing resep dokter).</p>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Waktu &amp; Tanggal</th>
                <th>Nama Obat &amp; Batch</th>
                <th>Jenis Mutasi</th>
                <th>Perubahan Qty</th>
                <th>Referensi / No. Resep</th>
                <th>Sisa Stok</th>
              </tr>
            </thead>
            <tbody>
              {movements.map((m, idx) => (
                <tr key={idx}>
                  <td><b>{m.date}</b></td>
                  <td>
                    <b>{m.medicine}</b>
                    <small className="text-[#758783] block font-mono">{m.batch}</small>
                  </td>
                  <td>
                    <Badge tone={m.type.includes("Masuk") ? "sage" : "peach"}>{m.type}</Badge>
                  </td>
                  <td>
                    <b className={m.qty.startsWith("+") ? "text-[#236b63]" : "text-[#d9534f]"}>
                      {m.qty}
                    </b>
                  </td>
                  <td>{m.ref}</td>
                  <td><b>{m.balance}</b></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}

