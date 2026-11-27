"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const logs = [
  {
    time: "18 Jun 2025, 11:24",
    user: "Dina Maharani (Super Admin)",
    category: "Aktivasi Klinik",
    detail: "Menyetujui pendaftaran Klinik Cabang Dago (REG-KL-2025-062)",
    ip: "103.114.76.12",
    status: "Berhasil",
  },
  {
    time: "18 Jun 2025, 09:15",
    user: "drh. Hendra Wijaya (Admin Klinik)",
    category: "Update Staf",
    detail: "Menambahkan akun dokter baru: drh. Maya Kusuma",
    ip: "182.253.110.45",
    status: "Berhasil",
  },
  {
    time: "17 Jun 2025, 16:40",
    user: "Sistem Otomatis",
    category: "Backup Database",
    detail: "Snapshot harian enkripsi cold storage AWS S3",
    ip: "10.0.4.1",
    status: "Berhasil",
  },
  {
    time: "17 Jun 2025, 14:02",
    user: "Dewi Anggraini (Kasir)",
    category: "Void Transaksi",
    detail: "Membatalkan invoice INV-2025-0899 (koreksi item obat)",
    ip: "182.253.110.45",
    status: "Berhasil",
  },
  {
    time: "16 Jun 2025, 20:11",
    user: "Unknown Login Attempt",
    category: "Keamanan Akun",
    detail: "Percobaan login gagal 3x berturut-turut pada user superadmin",
    ip: "194.26.29.11",
    status: "Gagal",
  },
];

export default function SuperAdminAuditLogsPage() {
  const [filter, setFilter] = useState("");

  const filteredLogs = logs.filter(
    (l) =>
      l.user.toLowerCase().includes(filter.toLowerCase()) ||
      l.category.toLowerCase().includes(filter.toLowerCase()) ||
      l.detail.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <AppLayout
      title="Audit Aktivitas Platform"
      role="super-admin"
      roleName="Super Admin"
      userName="Dina Maharani"
      userInitial="DM"
      active="audit-logs"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">AUDIT TRAIL &amp; LOGS</span>
          <h1>Audit Aktivitas Platform</h1>
          <p>Jejak audit seluruh perubahan status klinik, akun, konfigurasi, dan aksi kritikal sistem.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-outline" onClick={() => window.print()}>
            <Icon name="printer" size={15} /> Unduh Audit Log
          </button>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-field">
          <Icon name="search" size={15} className="search-icon" />
          <input
            type="text"
            className="control"
            placeholder="Cari aktor, aktivitas, IP..."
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
                <th>Waktu Kejadian</th>
                <th>Aktor / Pengguna</th>
                <th>Kategori</th>
                <th>Aktivitas &amp; Rincian</th>
                <th>Alamat IP</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((l, idx) => (
                <tr key={idx}>
                  <td>
                    <b>{l.time}</b>
                  </td>
                  <td>{l.user}</td>
                  <td>
                    <Badge tone={l.category === "Keamanan Akun" ? "danger" : "sage"}>
                      {l.category}
                    </Badge>
                  </td>
                  <td>{l.detail}</td>
                  <td>
                    <code className="text-xs">{l.ip}</code>
                  </td>
                  <td>
                    <Badge value={l.status} />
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

