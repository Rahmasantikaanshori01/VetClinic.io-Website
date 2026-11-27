"use client";

import React from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function ParamedisDashboardPage() {
  return (
    <AppLayout
      title="Dashboard Paramedis"
      role="paramedis"
      roleName="Paramedis Veteriner"
      userName="Siti Rahmawati, A.Md.Vet."
      userInitial="SR"
      active="dashboard"
    >
      {/* Welcome Mascot Banner */}
      <section
        className="welcome-banner mb-5"
        style={{
          background:
            "linear-gradient(135deg, #f0f7f3 0%, #fff8ed 50%, #f6eff8 100%)",
        }}
      >
        <div>
          <span className="eyebrow">TRIAGE &amp; PEMERIKSAAN AWAL • SENIN, 20 OKTOBER 2025</span>
          <h1>Selamat Pagi, Siti Rahmawati</h1>
          <p>
            Triage yang teliti adalah langkah pertama penyelamatan pasien. Saat ini ada{" "}
            <b>3 pasien</b> yang menunggu pengukuran tanda vital dan keluhan awal.
          </p>
          <div className="flex gap-2 mt-4 flex-wrap">
            <Link href="/paramedis/triage" className="btn btn-primary sm">
              <Icon name="activity" size={14} /> Mulai Triage Pasien (3)
            </Link>
            <Link href="/paramedis/patients" className="btn btn-secondary sm">
              <Icon name="search" size={14} /> Cari Pasien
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
            <Icon name="activity" size={16} />
          </div>
          <div>
            <span>Menunggu Triage</span>
            <strong>3 Pasien</strong>
            <small>Perlu ukur vital</small>
          </div>
        </div>
        <div className="metric metric-peach">
          <div className="metric-icon">
            <Icon name="check" size={16} />
          </div>
          <div>
            <span>Selesai Triage Hari Ini</span>
            <strong>15 Pasien</strong>
            <small>Diteruskan ke dokter</small>
          </div>
        </div>
        <div className="metric metric-lavender">
          <div className="metric-icon">
            <Icon name="clock" size={16} />
          </div>
          <div>
            <span>Rata-rata Waktu</span>
            <strong>4.5 Menit</strong>
            <small>Standar &lt; 7 menit</small>
          </div>
        </div>
        <div className="metric metric-yellow">
          <div className="metric-icon">
            <Icon name="paw" size={16} />
          </div>
          <div>
            <span>Total Pasien Terdaftar</span>
            <strong>18 Hewan</strong>
            <small>Dari meja resepsionis</small>
          </div>
        </div>
      </div>

      {/* Main Triage Queue Table */}
      <div className="card">
        <div className="card-head">
          <div>
            <span className="eyebrow">DAFTAR TUNGGU VITAL</span>
            <h2>Antrean Triage Pasien Baru</h2>
            <p>Pasien yang sudah check-in dan menunggu pengukuran tanda vital awal.</p>
          </div>
          <Link href="/paramedis/triage" className="btn btn-ghost sm">
            Lihat Semua →
          </Link>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>No. Antrean</th>
                <th>Pasien Hewan</th>
                <th>Pemilik</th>
                <th>Layanan Tujuan</th>
                <th>Status Triage</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <b className="text-[#236b63]">A-003</b>
                </td>
                <td>
                  <div className="patient-cell flex items-center gap-2">
                    <div className="avatar bg-[#e1eee7] text-[#236b63] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                      M
                    </div>
                    <div>
                      <b>Milo</b>
                      <small className="text-[#758783] block">Kucing Persia (Jantan, 2 Th)</small>
                    </div>
                  </div>
                </td>
                <td>Anisa Putri</td>
                <td>Pemeriksaan Kulit / Telinga</td>
                <td>
                  <Badge tone="yellow">Menunggu Triage</Badge>
                </td>
                <td>
                  <Link href="/paramedis/triage/exam" className="btn btn-primary sm">
                    Ukur Vital
                  </Link>
                </td>
              </tr>
              <tr>
                <td>
                  <b className="text-[#236b63]">A-004</b>
                </td>
                <td>
                  <div className="patient-cell flex items-center gap-2">
                    <div className="avatar bg-[#f6d7cc] text-[#8e5142] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                      C
                    </div>
                    <div>
                      <b>Coco</b>
                      <small className="text-[#758783] block">Golden Retriever (Betina, 3 Th)</small>
                    </div>
                  </div>
                </td>
                <td>Budi Santoso</td>
                <td>Vaksinasi Rabies</td>
                <td>
                  <Badge tone="yellow">Menunggu Triage</Badge>
                </td>
                <td>
                  <Link href="/paramedis/triage/exam" className="btn btn-primary sm">
                    Ukur Vital
                  </Link>
                </td>
              </tr>
              <tr>
                <td>
                  <b className="text-[#d9534f]">D-001</b>
                </td>
                <td>
                  <div className="patient-cell flex items-center gap-2">
                    <div className="avatar bg-[#f8d7da] text-[#721c24] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                      L
                    </div>
                    <div>
                      <b>Luna</b>
                      <small className="text-[#758783] block">Kucing Domestik (Betina, 1 Th)</small>
                    </div>
                  </div>
                </td>
                <td>Rina Sari</td>
                <td>Sesak Napas / Batuk</td>
                <td>
                  <Badge tone="danger">Prioritas Darurat</Badge>
                </td>
                <td>
                  <Link href="/paramedis/triage/exam" className="btn btn-primary sm bg-[#d9534f]">
                    Triage Segera
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}

