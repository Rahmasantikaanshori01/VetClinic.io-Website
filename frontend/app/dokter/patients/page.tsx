"use client";

import React, { useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const patients = [
  { id: "P0012", name: "Milo", species: "Kucing", breed: "Persia", gender: "Jantan", age: "2 thn", owner: "Anisa Putri", phone: "0812-4455-6677", lastVisit: "Hari ini", status: "Aktif" },
  { id: "P0013", name: "Coco", species: "Anjing", breed: "Golden Retriever", gender: "Betina", age: "3 thn", owner: "Budi Santoso", phone: "0813-8899-0011", lastVisit: "Hari ini", status: "Aktif" },
  { id: "P0014", name: "Bella", species: "Kucing", breed: "Anggora", gender: "Betina", age: "1.5 thn", owner: "Sari Wulandari", phone: "0817-2233-4455", lastVisit: "Hari ini", status: "Aktif" },
  { id: "P0015", name: "Rocky", species: "Anjing", breed: "Siberian Husky", gender: "Jantan", age: "4 thn", owner: "Hendra Wijaya", phone: "0818-1234-5678", lastVisit: "12 Okt 2025", status: "Aktif" },
  { id: "P0016", name: "Kuro", species: "Kucing", breed: "Munchkin", gender: "Jantan", age: "8 bln", owner: "Fajar Nugraha", phone: "0819-8765-4321", lastVisit: "05 Okt 2025", status: "Aktif" },
];

export default function DokterPatientsPage() {
  const [search, setSearch] = useState("");

  const filtered = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.owner.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase()) ||
      p.breed.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout
      title="Data Pasien"
      role="dokter"
      roleName="Dokter Hewan"
      userName="Dr. Andi Pratama"
      userInitial="AP"
      active="patients"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">REKAM PASIEN</span>
          <h1>Daftar Pasien Hewan</h1>
          <p>Seluruh pasien yang terdaftar dan memiliki riwayat pemeriksaan medis di klinik.</p>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-field">
          <Icon name="search" size={15} className="search-icon" />
          <input
            type="text"
            className="control"
            placeholder="Cari nama hewan, ID pasien, pemilik, atau ras..."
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
                <th>Kelamin &amp; Usia</th>
                <th>Pemilik &amp; Kontak</th>
                <th>Kunjungan Terakhir</th>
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
                  <td>
                    <span>{p.species}</span>
                    <small className="text-[#758783] block">{p.breed}</small>
                  </td>
                  <td>{p.gender} • {p.age}</td>
                  <td>
                    <b>{p.owner}</b>
                    <small className="text-[#758783] block">{p.phone}</small>
                  </td>
                  <td>{p.lastVisit}</td>
                  <td>
                    <div className="row-actions flex gap-1">
                      <Link href="/dokter/records/exam" className="btn btn-primary sm">
                        Periksa
                      </Link>
                      <Link href="/dokter/timeline" className="btn btn-secondary sm">
                        Timeline
                      </Link>
                    </div>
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

