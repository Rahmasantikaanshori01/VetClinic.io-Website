"use client";

import React from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function DokterVisitsPage() {
  return (
    <AppLayout
      title="Riwayat Kunjungan"
      role="dokter"
      roleName="Dokter Hewan"
      userName="Dr. Andi Pratama"
      userInitial="AP"
      active="visits"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">HISTORI LOG</span>
          <h1>Riwayat Kunjungan Praktik Dokter</h1>
          <p>Catatan seluruh kunjungan dan pemeriksaan yang telah Anda tangani.</p>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Tanggal &amp; Jam</th>
                <th>Pasien</th>
                <th>Pemilik</th>
                <th>Layanan / Tindakan</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>18 Jun 2025, 08:30</b></td>
                <td>Milo (Kucing Persia)</td>
                <td>Anisa Putri</td>
                <td>Check Up &amp; Pembersihan Telinga</td>
                <td><Badge value="Selesai" /></td>
              </tr>
              <tr>
                <td><b>17 Jun 2025, 14:15</b></td>
                <td>Coco (Golden Retriever)</td>
                <td>Budi Santoso</td>
                <td>Vaksinasi Rabies</td>
                <td><Badge value="Selesai" /></td>
              </tr>
              <tr>
                <td><b>17 Jun 2025, 10:00</b></td>
                <td>Bella (Kucing Anggora)</td>
                <td>Sari Wulandari</td>
                <td>Pemberian Obat Cacing &amp; Tetes Kutu</td>
                <td><Badge value="Selesai" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}

