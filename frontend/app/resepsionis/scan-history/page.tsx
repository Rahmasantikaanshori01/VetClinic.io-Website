"use client";

import React from "react";
import AppLayout from "@/components/AppLayout";
import Badge from "@/components/Badge";

export default function ResepsionisScanHistoryPage() {
  return (
    <AppLayout
      title="Riwayat QR Scan"
      role="resepsionis"
      roleName="Front Desk / Resepsionis"
      userName="Siti Nurhaliza"
      userInitial="SN"
      active="scan-history"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">LOG PEMINDAIAN KAMERA</span>
          <h1>Riwayat Pemindaian QR Check-In</h1>
          <p>Catatan stempel waktu pemindaian barcode kalung hewan dan QR tiket.</p>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Waktu Scan</th>
                <th>Kode Barcode</th>
                <th>Nama Pasien</th>
                <th>Metode Pindai</th>
                <th>Status Validasi</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>15 Okt 2025, 08:02</b></td>
                <td><code>VC-0001</code></td>
                <td>Milo (Anisa Putri)</td>
                <td>Kamera Scanner Depan</td>
                <td><Badge value="Berhasil" /></td>
              </tr>
              <tr>
                <td><b>15 Okt 2025, 09:31</b></td>
                <td><code>VC-0004</code></td>
                <td>Coco (Budi Santoso)</td>
                <td>Scanner Barcode Gun USB</td>
                <td><Badge value="Berhasil" /></td>
              </tr>
              <tr>
                <td><b>15 Okt 2025, 10:14</b></td>
                <td><code>QR-UNKNOWN-99</code></td>
                <td>Tidak Terdaftar</td>
                <td>Kamera Scanner Depan</td>
                <td><Badge value="QR Tidak Valid" tone="danger" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}

