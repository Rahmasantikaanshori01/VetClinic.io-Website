"use client";

import React from "react";
import AppLayout from "@/components/AppLayout";
import Badge from "@/components/Badge";

export default function ResepsionisHistoryPage() {
  return (
    <AppLayout
      title="Riwayat Pendaftaran"
      role="resepsionis"
      roleName="Front Desk / Resepsionis"
      userName="Siti Nurhaliza"
      userInitial="SN"
      active="history"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">HISTORI PENDAFTARAN</span>
          <h1>Riwayat Pendaftaran Pasien</h1>
          <p>Catatan seluruh registrasi baru dan kunjungan yang dilayani resepsionis.</p>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Waktu Daftar</th>
                <th>Pasien</th>
                <th>Pemilik</th>
                <th>Jenis Pendaftaran</th>
                <th>Dokter</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>15 Okt 2025, 08:00</b></td>
                <td>Milo (Persia)</td>
                <td>Anisa Putri</td>
                <td>Walk-In Langsung</td>
                <td>drh. Andi Pratama</td>
                <td><Badge value="Selesai" /></td>
              </tr>
              <tr>
                <td><b>15 Okt 2025, 09:30</b></td>
                <td>Coco (Golden)</td>
                <td>Budi Santoso</td>
                <td>Reservasi Mobile App (QR)</td>
                <td>drh. Andi Pratama</td>
                <td><Badge value="Selesai" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}

