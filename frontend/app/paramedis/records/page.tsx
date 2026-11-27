"use client";

import React from "react";
import AppLayout from "@/components/AppLayout";
import Badge from "@/components/Badge";

export default function ParamedisRecordsPage() {
  return (
    <AppLayout
      title="Riwayat Triage"
      role="paramedis"
      roleName="Paramedis Veteriner"
      userName="Siti Rahmawati, A.Md.Vet."
      userInitial="SR"
      active="records"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">ARSIP TRIAGE</span>
          <h1>Riwayat Pemeriksaan Awal Triage</h1>
          <p>Catatan pengukuran tanda vital yang telah diselesaikan oleh tim paramedis.</p>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Waktu</th>
                <th>Pasien &amp; Pemilik</th>
                <th>Berat Badan</th>
                <th>Suhu Rektal</th>
                <th>Denyut &amp; Napas</th>
                <th>Kondisi Awal</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>18 Jun 2025, 08:25</b></td>
                <td>Milo (Anisa Putri)</td>
                <td>5.2 kg</td>
                <td>38.4 °C</td>
                <td>132 bpm • 28/mnt</td>
                <td>Gatal telinga kanan, aktif</td>
                <td><Badge value="Selesai" /></td>
              </tr>
              <tr>
                <td><b>18 Jun 2025, 09:10</b></td>
                <td>Coco (Budi Santoso)</td>
                <td>26.5 kg</td>
                <td>38.6 °C</td>
                <td>98 bpm • 22/mnt</td>
                <td>Vaksinasi rutin, lincah</td>
                <td><Badge value="Selesai" /></td>
              </tr>
              <tr>
                <td><b>18 Jun 2025, 09:40</b></td>
                <td>Bella (Sari Wulandari)</td>
                <td>3.8 kg</td>
                <td>38.2 °C</td>
                <td>120 bpm • 26/mnt</td>
                <td>Kontrol luka operasi, baik</td>
                <td><Badge value="Selesai" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}

