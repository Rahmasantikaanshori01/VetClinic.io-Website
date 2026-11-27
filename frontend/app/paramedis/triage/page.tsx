"use client";

import React, { useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const triageList = [
  { no: "A-003", pet: "Milo", breed: "Persia (Jantan)", owner: "Anisa Putri", doctor: "drh. Andi Pratama", service: "Pemeriksaan Telinga", status: "Menunggu Triage" },
  { no: "A-004", pet: "Coco", breed: "Golden Retriever", owner: "Budi Santoso", doctor: "drh. Andi Pratama", service: "Vaksinasi Rabies", status: "Menunggu Triage" },
  { no: "D-001", pet: "Luna", breed: "Kucing Domestik", owner: "Rina Sari", doctor: "drh. Maya Kusuma", service: "Sesak Napas / Batuk", status: "Prioritas Darurat" },
  { no: "A-002", pet: "Bella", breed: "Anggora", owner: "Sari Wulandari", doctor: "drh. Maya Kusuma", service: "Kontrol Jahitan", status: "Selesai Triage" },
];

export default function ParamedisTriageIndexPage() {
  const [filter, setFilter] = useState("");

  const filtered = triageList.filter(
    (item) =>
      item.pet.toLowerCase().includes(filter.toLowerCase()) ||
      item.owner.toLowerCase().includes(filter.toLowerCase()) ||
      item.no.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <AppLayout
      title="Antrean Triage"
      role="paramedis"
      roleName="Paramedis Veteriner"
      userName="Siti Rahmawati, A.Md.Vet."
      userInitial="SR"
      active="triage"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">PEMERIKSAAN VITAL AWAL</span>
          <h1>Daftar Antrean Triage Pasien</h1>
          <p>Lakukan pengukuran berat badan, suhu tubuh rektal, dan pengamatan kondisi fisik awal.</p>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-field">
          <Icon name="search" size={15} className="search-icon" />
          <input
            type="text"
            className="control"
            placeholder="Cari no antrean, pasien, atau pemilik..."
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
                <th>No. Antrean</th>
                <th>Pasien Hewan</th>
                <th>Pemilik</th>
                <th>Dokter Tujuan</th>
                <th>Layanan</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.no}>
                  <td>
                    <b className={item.status === "Prioritas Darurat" ? "text-[#d9534f]" : "text-[#236b63]"}>
                      {item.no}
                    </b>
                  </td>
                  <td>
                    <b>{item.pet}</b>
                    <small className="text-[#758783] block">{item.breed}</small>
                  </td>
                  <td>{item.owner}</td>
                  <td>{item.doctor}</td>
                  <td>{item.service}</td>
                  <td>
                    <Badge value={item.status} />
                  </td>
                  <td>
                    {item.status !== "Selesai Triage" ? (
                      <Link href="/paramedis/triage/exam" className="btn btn-primary sm">
                        Ukur Vital
                      </Link>
                    ) : (
                      <span className="text-xs text-[#236b63] font-bold">✓ Sudah ke Dokter</span>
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

