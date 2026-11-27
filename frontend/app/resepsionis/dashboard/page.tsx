"use client";

import React from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function ResepsionisDashboardPage() {
  return (
    <AppLayout
      title="Dashboard Resepsionis"
      role="resepsionis"
      roleName="Front Desk / Resepsionis"
      userName="Siti Nurhaliza"
      userInitial="SN"
      active="dashboard"
    >
      {/* Welcome Mascot Banner */}
      <section
        className="welcome-banner mb-5"
        style={{
          background: "linear-gradient(135deg, #fff9ed 0%, #fbe9df 42%, #edf7f1 100%)",
        }}
      >
        <div>
          <span className="eyebrow">RABU, 15 OKTOBER 2025 • MEJA PENDAFTARAN</span>
          <h1>Selamat pagi, Siti Nurhaliza</h1>
          <p>
            Semangat hari ini. Lima sahabat kecil menunggu pelayanan terbaik Anda di Front Desk VetClinic.io.
          </p>
          <div className="flex gap-2 mt-4 flex-wrap">
            <Link href="/resepsionis/register" className="btn btn-primary sm">
              <Icon name="plus" size={14} /> Pendaftaran Pasien Baru
            </Link>
            <Link href="/resepsionis/scanner" className="btn btn-secondary sm">
              <Icon name="scan" size={14} /> Scan Kedatangan (QR)
            </Link>
            <Link href="/resepsionis/barcode" className="btn btn-soft sm">
              <Icon name="barcode" size={14} /> Cetak Label Kalung
            </Link>
          </div>
        </div>
        <div className="welcome-art">
          <span className="art-sun"></span>
          <span className="art-bush one"></span>
          <span className="art-bush two"></span>
        </div>
      </section>

      {/* Stat Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <div className="metric metric-sage">
          <div className="metric-icon">
            <Icon name="paw" size={16} />
          </div>
          <div>
            <span>Pasien Hari Ini</span>
            <strong>18 Hewan</strong>
            <small>12% dari kemarin</small>
          </div>
        </div>
        <div className="metric metric-peach">
          <div className="metric-icon">
            <Icon name="calendar" size={16} />
          </div>
          <div>
            <span>Pendaftaran Baru</span>
            <strong>12 Pasien</strong>
            <small>3 walk-in baru</small>
          </div>
        </div>
        <div className="metric metric-lavender">
          <div className="metric-icon">
            <Icon name="scan" size={16} />
          </div>
          <div>
            <span>QR Scan Kedatangan</span>
            <strong>10 Scan</strong>
            <small>Semua terverifikasi</small>
          </div>
        </div>
        <div className="metric metric-yellow">
          <div className="metric-icon">
            <Icon name="clock" size={16} />
          </div>
          <div>
            <span>Total Antrean Aktif</span>
            <strong>5 Pasien</strong>
            <small>Ruang tunggu siap</small>
          </div>
        </div>
      </div>

      {/* Main Table: Jadwal Kedatangan */}
      <div className="card">
        <div className="card-head">
          <div>
            <span className="eyebrow">AGENDA FRONT DESK</span>
            <h2>Jadwal &amp; Kedatangan Pasien Hari Ini</h2>
            <p>Pasien yang dijadwalkan untuk konsultasi, vaksinasi, dan check-in kedatangan.</p>
          </div>
          <Link href="/resepsionis/queue" className="btn btn-ghost sm">
            Lihat Semua →
          </Link>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Waktu</th>
                <th>Pasien Hewan</th>
                <th>Pemilik</th>
                <th>Dokter Dituju</th>
                <th>Layanan</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>08:00 WIB</b></td>
                <td>
                  <div className="patient-cell flex items-center gap-2">
                    <div className="avatar bg-[#f6d7cc] text-[#8e5142] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                      M
                    </div>
                    <b>Milo</b>
                  </div>
                </td>
                <td>Anisa Putri</td>
                <td>drh. Andi Pratama</td>
                <td>Pemeriksaan Telinga</td>
                <td><Badge tone="yellow">Menunggu</Badge></td>
                <td>
                  <div className="flex gap-1">
                    <Link href="/resepsionis/barcode" className="btn btn-secondary sm" title="Cetak Kalung">
                      <Icon name="barcode" size={13} />
                    </Link>
                    <Link href="/resepsionis/queue" className="btn btn-primary sm">Panggil</Link>
                  </div>
                </td>
              </tr>
              <tr>
                <td><b>09:30 WIB</b></td>
                <td>
                  <div className="patient-cell flex items-center gap-2">
                    <div className="avatar bg-[#e1eee7] text-[#236b63] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                      C
                    </div>
                    <b>Coco</b>
                  </div>
                </td>
                <td>Budi Santoso</td>
                <td>drh. Andi Pratama</td>
                <td>Vaksinasi Rabies</td>
                <td><Badge tone="blue">Dalam Proses</Badge></td>
                <td>
                  <div className="flex gap-1">
                    <Link href="/resepsionis/barcode" className="btn btn-secondary sm" title="Cetak Kalung">
                      <Icon name="barcode" size={13} />
                    </Link>
                    <Link href="/resepsionis/queue" className="btn btn-secondary sm">Detail</Link>
                  </div>
                </td>
              </tr>
              <tr>
                <td><b>11:00 WIB</b></td>
                <td>
                  <div className="patient-cell flex items-center gap-2">
                    <div className="avatar bg-[#e4e2f5] text-[#55527f] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                      B
                    </div>
                    <b>Bella</b>
                  </div>
                </td>
                <td>Sari Wulandari</td>
                <td>drh. Maya Kusuma</td>
                <td>Check Up Rutin</td>
                <td><Badge tone="green">Selesai</Badge></td>
                <td>
                  <Link href="/resepsionis/history" className="btn btn-secondary sm">Histori</Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}

