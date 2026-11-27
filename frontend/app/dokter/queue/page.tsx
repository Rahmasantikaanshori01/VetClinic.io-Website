"use client";

import React, { useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const queues = [
  { no: "A-01", time: "08:30 WIB", pet: "Milo", breed: "Persia (Jantan)", owner: "Anisa Putri", triageBB: "5.2 kg", triageTemp: "38.4 °C", status: "Diperiksa" },
  { no: "A-02", time: "09:15 WIB", pet: "Coco", breed: "Golden Retriever (Betina)", owner: "Budi Santoso", triageBB: "26.5 kg", triageTemp: "38.6 °C", status: "Menunggu" },
  { no: "A-03", time: "10:00 WIB", pet: "Bella", breed: "Anggora (Betina)", owner: "Sari Wulandari", triageBB: "3.8 kg", triageTemp: "38.2 °C", status: "Menunggu" },
  { no: "A-04", time: "10:45 WIB", pet: "Kuro", breed: "Munchkin (Jantan)", owner: "Fajar Nugraha", triageBB: "3.1 kg", triageTemp: "38.5 °C", status: "Menunggu" },
];

export default function DokterQueuePage() {
  const [filter, setFilter] = useState("");

  const filtered = queues.filter(
    (q) =>
      q.pet.toLowerCase().includes(filter.toLowerCase()) ||
      q.owner.toLowerCase().includes(filter.toLowerCase()) ||
      q.no.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <AppLayout
      title="Jadwal & Antrean"
      role="dokter"
      roleName="Dokter Hewan"
      userName="Dr. Andi Pratama"
      userInitial="AP"
      active="queue"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">AGENDA HARI INI</span>
          <h1>Antrean Pemeriksaan Pasien Dokter</h1>
          <p>Pasien yang telah melalui tahap pemeriksaan awal (triage paramedis) dan siap diperiksa.</p>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-field">
          <Icon name="search" size={15} className="search-icon" />
          <input
            type="text"
            className="control"
            placeholder="Cari nomor antrean, nama hewan, atau pemilik..."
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
                <th>No. &amp; Waktu</th>
                <th>Pasien Hewan</th>
                <th>Pemilik</th>
                <th>Triage Paramedis (BB &amp; Suhu)</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.no}>
                  <td>
                    <b className="text-[#236b63]">{item.no}</b>
                    <small className="text-[#758783] block">{item.time}</small>
                  </td>
                  <td>
                    <b>{item.pet}</b>
                    <small className="text-[#758783] block">{item.breed}</small>
                  </td>
                  <td>{item.owner}</td>
                  <td>
                    <span>BB: {item.triageBB}</span> • <span>Suhu: {item.triageTemp}</span>
                  </td>
                  <td>
                    <Badge value={item.status} />
                  </td>
                  <td>
                    <Link href="/dokter/records/exam" className="btn btn-primary sm">
                      Mulai Periksa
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

