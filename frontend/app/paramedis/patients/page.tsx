"use client";

import React, { useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const patients = [
  { id: "P0012", name: "Milo", species: "Kucing Persia", owner: "Anisa Putri", lastBB: "5.2 kg", lastTemp: "38.4 °C", status: "Aktif" },
  { id: "P0013", name: "Coco", species: "Golden Retriever", owner: "Budi Santoso", lastBB: "26.5 kg", lastTemp: "38.6 °C", status: "Aktif" },
  { id: "P0014", name: "Bella", species: "Kucing Anggora", owner: "Sari Wulandari", lastBB: "3.8 kg", lastTemp: "38.2 °C", status: "Aktif" },
  { id: "P0015", name: "Luna", species: "Kucing Domestik", owner: "Rina Sari", lastBB: "3.4 kg", lastTemp: "39.1 °C", status: "Prioritas Darurat" },
];

export default function ParamedisPatientsPage() {
  const [search, setSearch] = useState("");

  const filtered = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.owner.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout
      title="Data Pasien"
      role="paramedis"
      roleName="Paramedis Veteriner"
      userName="Siti Rahmawati, A.Md.Vet."
      userInitial="SR"
      active="patients"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">DATA PASIEN HEWAN</span>
          <h1>Daftar Pasien Triage</h1>
          <p>Catatan antropometri berat badan dan histori tanda vital pasien hewan.</p>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-field">
          <Icon name="search" size={15} className="search-icon" />
          <input
            type="text"
            className="control"
            placeholder="Cari ID, nama hewan, atau pemilik..."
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
                <th>ID &amp; Nama Pasien</th>
                <th>Spesies &amp; Ras</th>
                <th>Pemilik</th>
                <th>Tanda Vital Terakhir</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td>
                    <b>{p.name}</b>
                    <small className="text-[#758783] block">ID: {p.id}</small>
                  </td>
                  <td>{p.species}</td>
                  <td>{p.owner}</td>
                  <td>
                    <span>BB: {p.lastBB}</span> • <span>Suhu: {p.lastTemp}</span>
                  </td>
                  <td>
                    <Badge value={p.status} />
                  </td>
                  <td>
                    <Link href="/paramedis/triage/exam" className="btn btn-primary sm">
                      Triage Ulang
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

