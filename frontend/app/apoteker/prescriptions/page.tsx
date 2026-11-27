"use client";

import React, { useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const prescriptions = [
  { no: "RX-2025-089", pet: "Milo", owner: "Anisa Putri", doctor: "drh. Andi Pratama", items: "Ivermectin Ear Drop, Amoxicillin 15ml", date: "Hari Ini, 08:45", status: "Menunggu" },
  { no: "RX-2025-088", pet: "Coco", owner: "Budi Santoso", doctor: "drh. Andi Pratama", items: "Nutri-Plus Gel (1 Tube)", date: "Hari Ini, 09:30", status: "Siap Diserahkan" },
  { no: "RX-2025-087", pet: "Bella", owner: "Sari Wulandari", doctor: "drh. Maya Kusuma", items: "Amoxicillin Drop 15ml", date: "Hari Ini, 10:15", status: "Selesai" },
];

export default function ApotekerPrescriptionsPage() {
  const [filter, setFilter] = useState("");

  const filtered = prescriptions.filter(
    (p) =>
      p.no.toLowerCase().includes(filter.toLowerCase()) ||
      p.pet.toLowerCase().includes(filter.toLowerCase()) ||
      p.owner.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <AppLayout
      title="Resep Digital"
      role="apoteker"
      roleName="Apoteker Penanggung Jawab"
      userName="apt. Farhan Pratama, S.Farm."
      userInitial="FP"
      active="prescriptions"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">E-RESEP FARMASI</span>
          <h1>Daftar Resep Digital Dokter</h1>
          <p>Seluruh resep yang diteruskan secara elektronik dari ruang praktik dokter hewan.</p>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-field">
          <Icon name="search" size={15} className="search-icon" />
          <input
            type="text"
            className="control"
            placeholder="Cari no resep, pasien, atau pemilik..."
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
                <th>No. Resep &amp; Waktu</th>
                <th>Pasien &amp; Pemilik</th>
                <th>Dokter Penulis</th>
                <th>Daftar Obat</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.no}>
                  <td>
                    <b className="text-[#236b63] font-mono">{r.no}</b>
                    <small className="text-[#758783] block">{r.date}</small>
                  </td>
                  <td>
                    <b>{r.pet}</b>
                    <small className="text-[#758783] block">{r.owner}</small>
                  </td>
                  <td>{r.doctor}</td>
                  <td>{r.items}</td>
                  <td><Badge value={r.status} /></td>
                  <td>
                    {r.status === "Menunggu" ? (
                      <Link href="/apoteker/dispensing" className="btn btn-primary sm">
                        Siapkan
                      </Link>
                    ) : r.status === "Siap Diserahkan" ? (
                      <Link href="/apoteker/handover" className="btn btn-secondary sm">
                        Serahkan
                      </Link>
                    ) : (
                      <span className="text-xs text-[#236b63] font-bold">✓ Selesai</span>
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

