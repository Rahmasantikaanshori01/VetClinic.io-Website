"use client";

import React, { useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const queues = [
  { no: "A-01", time: "08:30 WIB", pet: "Milo", breed: "Persia (Jantan)", owner: "Anisa Putri", doctor: "drh. Andi Pratama", status: "Diperiksa" },
  { no: "A-02", time: "09:15 WIB", pet: "Coco", breed: "Golden Retriever", owner: "Budi Santoso", doctor: "drh. Andi Pratama", status: "Menunggu" },
  { no: "B-01", time: "10:00 WIB", pet: "Bella", breed: "Anggora", owner: "Sari Wulandari", doctor: "drh. Maya Kusuma", status: "Menunggu" },
  { no: "A-03", time: "10:45 WIB", pet: "Max", breed: "Beagle", owner: "Andi Wijaya", doctor: "drh. Andi Pratama", status: "Terjadwal" },
];

export default function ResepsionisQueuePage() {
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
      role="resepsionis"
      roleName="Front Desk / Resepsionis"
      userName="Siti Nurhaliza"
      userInitial="SN"
      active="queue"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">PANGGILAN ANTREAN</span>
          <h1>Jadwal &amp; Antrean Pasien Hari Ini</h1>
          <p>Kelola pemanggilan nomor antrean dan status kehadiran pasien di ruang tunggu.</p>
        </div>
        <div className="page-actions">
          <Link href="/resepsionis/scanner" className="btn btn-secondary">
            <Icon name="scan" size={15} /> Scan Kedatangan
          </Link>
          <Link href="/resepsionis/register" className="btn btn-primary">
            <Icon name="plus" size={15} /> Tambah Antrean Baru
          </Link>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>No. &amp; Jam</th>
                <th>Pasien Hewan</th>
                <th>Pemilik</th>
                <th>Dokter Tujuan</th>
                <th>Status</th>
                <th>Aksi Panggilan</th>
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
                  <td>{item.doctor}</td>
                  <td><Badge value={item.status} /></td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-primary sm"
                      onClick={() => alert(`Memanggil nomor antrean ${item.no}: Pasien ${item.pet} ke ruang ${item.doctor}`)}
                    >
                      Panggil Antrean 📢
                    </button>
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

