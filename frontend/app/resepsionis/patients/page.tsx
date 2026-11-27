"use client";

import React, { useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const patients = [
  { id: "VC-0001", name: "Milo", species: "Kucing Persia", owner: "Anisa Putri", phone: "0812-3456-7890", status: "Aktif" },
  { id: "VC-0002", name: "Coco", species: "Golden Retriever", owner: "Budi Santoso", phone: "0813-8899-0011", status: "Aktif" },
  { id: "VC-0003", name: "Bella", species: "Kucing Anggora", owner: "Sari Wulandari", phone: "0817-2233-4455", status: "Aktif" },
  { id: "VC-0004", name: "Max", species: "Anjing Beagle", owner: "Andi Wijaya", phone: "0818-7766-5544", status: "Aktif" },
];

export default function ResepsionisPatientsPage() {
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
      role="resepsionis"
      roleName="Front Desk / Resepsionis"
      userName="Siti Nurhaliza"
      userInitial="SN"
      active="patients"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">DATABASE FRONT DESK</span>
          <h1>Daftar Pasien Hewan Terdaftar</h1>
          <p>Seluruh pasien yang memiliki kartu dan nomor barcode resmi VetClinic.io.</p>
        </div>
        <div className="page-actions">
          <Link href="/resepsionis/register" className="btn btn-primary">
            <Icon name="plus" size={15} /> Registrasi Pasien Baru
          </Link>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-field">
          <Icon name="search" size={15} className="search-icon" />
          <input
            type="text"
            className="control"
            placeholder="Cari barcode ID, nama hewan, atau pemilik..."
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
                <th>Barcode ID &amp; Pasien</th>
                <th>Spesies &amp; Ras</th>
                <th>Pemilik &amp; WhatsApp</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td>
                    <b>{p.name}</b>
                    <small className="text-[#236b63] font-mono block">{p.id}</small>
                  </td>
                  <td>{p.species}</td>
                  <td>
                    <b>{p.owner}</b>
                    <small className="text-[#758783] block">{p.phone}</small>
                  </td>
                  <td><Badge value={p.status} /></td>
                  <td>
                    <div className="row-actions flex gap-1">
                      <Link href="/resepsionis/barcode" className="btn btn-secondary sm" title="Cetak Barcode">
                        <Icon name="barcode" size={14} /> Cetak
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

