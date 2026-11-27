"use client";

import React, { useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const records = [
  { rm: "RM-2025-1018", date: "Hari Ini, 08:30", pet: "Milo", breed: "Persia", owner: "Anisa Putri", diagnosis: "Otitis Externa (Otodectes cynotis)", doctor: "Dr. Andi Pratama", status: "Draft" },
  { rm: "RM-2025-1015", date: "15 Okt 2025", pet: "Coco", breed: "Golden Retriever", owner: "Budi Santoso", diagnosis: "Vaksinasi Rabies & Booster DHPPi", doctor: "Dr. Andi Pratama", status: "Selesai" },
  { rm: "RM-2025-1010", date: "10 Okt 2025", pet: "Bella", breed: "Anggora", owner: "Sari Wulandari", diagnosis: "Post-Ovariohysterectomy Wound Healing", doctor: "Dr. Andi Pratama", status: "Selesai" },
  { rm: "RM-2025-0994", date: "28 Sep 2025", pet: "Rocky", breed: "Husky", owner: "Hendra Wijaya", diagnosis: "Gastroenteritis Akut", doctor: "Dr. Andi Pratama", status: "Selesai" },
];

export default function DokterRecordsPage() {
  const [filter, setFilter] = useState("");

  const filtered = records.filter(
    (r) =>
      r.rm.toLowerCase().includes(filter.toLowerCase()) ||
      r.pet.toLowerCase().includes(filter.toLowerCase()) ||
      r.diagnosis.toLowerCase().includes(filter.toLowerCase()) ||
      r.owner.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <AppLayout
      title="Rekam Medis"
      role="dokter"
      roleName="Dokter Hewan"
      userName="Dr. Andi Pratama"
      userInitial="AP"
      active="records"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">ARSIP KLINIS</span>
          <h1>Rekam Medis Elektronik (RME)</h1>
          <p>Seluruh riwayat pemeriksaan, diagnosis klinis, tindakan, dan resep pasien hewan.</p>
        </div>
        <div className="page-actions">
          <Link href="/dokter/records/exam" className="btn btn-primary">
            <Icon name="plus" size={15} /> Buat Pemeriksaan Baru
          </Link>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-field">
          <Icon name="search" size={15} className="search-icon" />
          <input
            type="text"
            className="control"
            placeholder="Cari nomor RM, nama hewan, atau diagnosis..."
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
                <th>No. RM &amp; Tanggal</th>
                <th>Pasien Hewan</th>
                <th>Pemilik</th>
                <th>Diagnosis Utama</th>
                <th>Status Rekam</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.rm}>
                  <td>
                    <b className="text-[#236b63]">{item.rm}</b>
                    <small className="text-[#758783] block">{item.date}</small>
                  </td>
                  <td>
                    <b>{item.pet}</b>
                    <small className="text-[#758783] block">{item.breed}</small>
                  </td>
                  <td>{item.owner}</td>
                  <td>{item.diagnosis}</td>
                  <td>
                    <Badge value={item.status} />
                  </td>
                  <td>
                    <Link href="/dokter/records/exam" className="btn btn-secondary sm">
                      Buka RME
                    </Link>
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

