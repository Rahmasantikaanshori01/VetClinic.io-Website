"use client";

import React from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function ApotekerDashboardPage() {
  return (
    <AppLayout
      title="Dashboard Farmasi"
      role="apoteker"
      roleName="Apoteker Penanggung Jawab"
      userName="apt. Farhan Pratama, S.Farm."
      userInitial="FP"
      active="dashboard"
    >
      {/* Welcome Header */}
      <section
        className="welcome-banner mb-5"
        style={{
          background: "linear-gradient(135deg, #eef5f1 0%, #f6e8e2 50%, #eff2f6 100%)",
        }}
      >
        <div>
          <span className="eyebrow">INSTALASI FARMASI VETERINER • SENIN, 20 OKTOBER 2025</span>
          <h1>Selamat Pagi, apt. Farhan Pratama</h1>
          <p>
            Terdapat <b>3 resep digital</b> yang menunggu penyiapan dan peracikan obat hari ini.
          </p>
          <div className="flex gap-2 mt-4 flex-wrap">
            <Link href="/apoteker/prescriptions" className="btn btn-primary sm">
              <Icon name="pill" size={14} /> Lihat Resep Masuk (3)
            </Link>
            <Link href="/apoteker/stock" className="btn btn-secondary sm">
              <Icon name="package" size={14} /> Manajemen Stok Obat
            </Link>
            <Link href="/apoteker/stock/risk" className="btn btn-soft sm">
              <Icon name="shield" size={14} /> Peringatan Stok &amp; Expired
            </Link>
          </div>
        </div>
        <div className="welcome-art">
          <span className="art-sun"></span>
          <span className="art-bush one"></span>
          <span className="art-bush two"></span>
        </div>
      </section>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <div className="metric metric-sage">
          <div className="metric-icon">
            <Icon name="file-text" size={16} />
          </div>
          <div>
            <span>Resep Masuk Menunggu</span>
            <strong>3 Resep</strong>
            <small>Perlu disiapkan</small>
          </div>
        </div>
        <div className="metric metric-lavender">
          <div className="metric-icon">
            <Icon name="pill" size={16} />
          </div>
          <div>
            <span>Obat Selesai Disiapkan</span>
            <strong>18 Item</strong>
            <small>Siap diserahkan</small>
          </div>
        </div>
        <div className="metric metric-peach">
          <div className="metric-icon">
            <Icon name="package" size={16} />
          </div>
          <div>
            <span>Peringatan Stok Menipis</span>
            <strong>4 Item</strong>
            <small>&lt; Batas Minimum</small>
          </div>
        </div>
        <div className="metric metric-pink">
          <div className="metric-icon">
            <Icon name="clock" size={16} />
          </div>
          <div>
            <span>Mendekati Kedaluwarsa</span>
            <strong>2 Batch</strong>
            <small>&lt; 30 Hari (FEFO)</small>
          </div>
        </div>
      </div>

      {/* Main Table: Resep Digital Masuk */}
      <div className="card">
        <div className="card-head">
          <div>
            <span className="eyebrow">ANTREAN FARMASI</span>
            <h2>Resep Digital Masuk dari Dokter</h2>
            <p>Daftar resep dari dokter hewan yang memerlukan penyiapan dan peracikan.</p>
          </div>
          <Link href="/apoteker/prescriptions" className="btn btn-ghost sm">
            Semua Resep →
          </Link>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>No. Resep</th>
                <th>Pasien Hewan</th>
                <th>Dokter Penulis</th>
                <th>Item Obat</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <b className="text-[#236b63] font-mono">RX-2025-089</b>
                </td>
                <td>
                  <div className="patient-cell flex items-center gap-2">
                    <div className="avatar bg-[#f6d7cc] text-[#8e5142] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                      M
                    </div>
                    <div>
                      <b>Milo</b>
                      <small className="text-[#758783] block">Kucing Persia</small>
                    </div>
                  </div>
                </td>
                <td>drh. Andi Pratama</td>
                <td>Ivermectin Ear Drop, Amoxicillin 15ml</td>
                <td>
                  <Badge tone="yellow">Menunggu Penyiapan</Badge>
                </td>
                <td>
                  <Link href="/apoteker/dispensing" className="btn btn-primary sm">
                    Siapkan Obat
                  </Link>
                </td>
              </tr>
              <tr>
                <td>
                  <b className="text-[#236b63] font-mono">RX-2025-088</b>
                </td>
                <td>
                  <div className="patient-cell flex items-center gap-2">
                    <div className="avatar bg-[#e1eee7] text-[#236b63] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                      C
                    </div>
                    <div>
                      <b>Coco</b>
                      <small className="text-[#758783] block">Golden Retriever</small>
                    </div>
                  </div>
                </td>
                <td>drh. Andi Pratama</td>
                <td>Nutri-Plus Gel (1 Tube)</td>
                <td>
                  <Badge tone="blue">Siap Diserahkan</Badge>
                </td>
                <td>
                  <Link href="/apoteker/handover" className="btn btn-secondary sm">
                    Serahkan
                  </Link>
                </td>
              </tr>
              <tr>
                <td>
                  <b className="text-[#236b63] font-mono">RX-2025-087</b>
                </td>
                <td>
                  <div className="patient-cell flex items-center gap-2">
                    <div className="avatar bg-[#e4e2f5] text-[#55527f] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                      B
                    </div>
                    <div>
                      <b>Bella</b>
                      <small className="text-[#758783] block">Kucing Anggora</small>
                    </div>
                  </div>
                </td>
                <td>drh. Maya Kusuma</td>
                <td>Amoxicillin Drop 15ml</td>
                <td>
                  <Badge tone="green">Selesai Diserahkan</Badge>
                </td>
                <td>
                  <span className="text-xs text-[#236b63] font-bold">✓ Tuntas</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}

