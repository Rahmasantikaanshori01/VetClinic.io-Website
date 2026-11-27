"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const appointmentsList = [
  { no: "A-01", time: "08:30 WIB", pet: "Milo", owner: "Anisa Putri", type: "Kucing Persia", doc: "drh. Andi Pratama", service: "Konsultasi & Telinga", status: "Diperiksa" },
  { no: "A-02", time: "09:15 WIB", pet: "Coco", owner: "Budi Santoso", type: "Golden Retriever", doc: "drh. Andi Pratama", service: "Vaksinasi Tahunan", status: "Menunggu" },
  { no: "B-01", time: "10:00 WIB", pet: "Bella", owner: "Dewi Lestari", type: "Kucing Domestik", doc: "drh. Maya Kusuma", service: "Sterilisasi", status: "Menunggu" },
  { no: "B-02", time: "10:45 WIB", pet: "Rocky", owner: "Hendra Wijaya", type: "Anjing Husky", doc: "drh. Maya Kusuma", service: "Scaling Karang Gigi", status: "Menunggu" },
  { no: "A-03", time: "11:30 WIB", pet: "Kuro", owner: "Fajar Nugraha", type: "Kucing Munchkin", doc: "drh. Andi Pratama", service: "Perawatan Kulit (Jamur)", status: "Menunggu" },
];

export default function AdminKlinikAppointmentsPage() {
  const [filter, setFilter] = useState("");

  const filtered = appointmentsList.filter(
    (a) =>
      a.pet.toLowerCase().includes(filter.toLowerCase()) ||
      a.owner.toLowerCase().includes(filter.toLowerCase()) ||
      a.doc.toLowerCase().includes(filter.toLowerCase()) ||
      a.no.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <AppLayout
      title="Antrean & Kunjungan"
      role="admin-klinik"
      roleName="Admin Klinik"
      userName="drh. Hendra Wijaya"
      userInitial="HW"
      active="appointments"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">MONITORING HARIAN</span>
          <h1>Monitoring Antrean &amp; Kunjungan Pasien</h1>
          <p>Pantau seluruh arus antrean pemeriksaan dan janji temu pasien hari ini.</p>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-field">
          <Icon name="search" size={15} className="search-icon" />
          <input
            type="text"
            className="control"
            placeholder="Cari pasien, pemilik, atau dokter..."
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
                <th>Pasien &amp; Pemilik</th>
                <th>Dokter Penanggung Jawab</th>
                <th>Layanan Diminta</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, idx) => (
                <tr key={idx}>
                  <td>
                    <b className="text-[#236b63]">{item.no}</b>
                    <small className="text-[#758783] block">{item.time}</small>
                  </td>
                  <td>
                    <b>{item.pet}</b>
                    <small className="text-[#758783] block">
                      {item.owner} ({item.type})
                    </small>
                  </td>
                  <td>{item.doc}</td>
                  <td>{item.service}</td>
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

