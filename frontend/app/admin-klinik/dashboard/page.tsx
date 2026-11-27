"use client";

import React from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function AdminKlinikDashboardPage() {
  return (
    <AppLayout
      title="Dashboard Klinik"
      role="admin-klinik"
      roleName="Admin Klinik"
      userName="drh. Hendra Wijaya"
      userInitial="HW"
      active="dashboard"
    >
      {/* Welcome Section */}
      <section className="welcome-banner mb-5">
        <div>
          <span className="eyebrow">RABU, 18 JUNI 2025 • CABANG BANDUNG DAGO</span>
          <h1>Selamat pagi, Admin Klinik</h1>
          <p>
            Operasional klinik hari ini berjalan lancar. Terdapat <b>5 pasien dalam antrean aktif</b>, 2 dokter sedang bertugas, dan 1 jenis obat memerlukan restock segera.
          </p>
          <div className="flex gap-2 mt-4 flex-wrap">
            <Link href="/admin-klinik/appointments" className="btn btn-primary sm">
              <Icon name="calendar" size={14} /> Pantau Antrean (5)
            </Link>
            <Link href="/admin-klinik/staff" className="btn btn-secondary sm">
              <Icon name="users" size={14} /> Manajemen Pegawai
            </Link>
            <Link href="/admin-klinik/inventory" className="btn btn-soft sm">
              <Icon name="package" size={14} /> Cek Stok Obat
            </Link>
          </div>
        </div>
        <div className="welcome-art">
          <span className="art-sun"></span>
          <span className="art-bush one"></span>
          <span className="art-bush two"></span>
        </div>
      </section>

      {/* 6 Metric Cards */}
      <div className="metric-grid">
        <div className="metric metric-sage">
          <div className="metric-icon">
            <Icon name="paw" size={16} />
          </div>
          <div>
            <span>Pasien Terdaftar</span>
            <strong>1.248</strong>
            <small>+12 minggu ini</small>
          </div>
        </div>
        <div className="metric metric-peach">
          <div className="metric-icon">
            <Icon name="calendar" size={16} />
          </div>
          <div>
            <span>Janji Temu Hari Ini</span>
            <strong>18</strong>
            <small>5 menunggu</small>
          </div>
        </div>
        <div className="metric metric-lavender">
          <div className="metric-icon">
            <Icon name="doctors" size={16} />
          </div>
          <div>
            <span>Dokter Bertugas</span>
            <strong>3 / 4</strong>
            <small>Hadir semua shift</small>
          </div>
        </div>
        <div className="metric metric-pink">
          <div className="metric-icon">
            <Icon name="check" size={16} />
          </div>
          <div>
            <span>Pemeriksaan Selesai</span>
            <strong>13</strong>
            <small>72% target harian</small>
          </div>
        </div>
        <div className="metric metric-yellow">
          <div className="metric-icon">
            <Icon name="package" size={16} />
          </div>
          <div>
            <span>Obat Stok Rendah</span>
            <strong>2</strong>
            <small>Perlu pemesanan</small>
          </div>
        </div>
        <div className="metric metric-sage">
          <div className="metric-icon">
            <Icon name="file-text" size={16} />
          </div>
          <div>
            <span>Layanan Aktif</span>
            <strong>24</strong>
            <small>Tarif terbarui</small>
          </div>
        </div>
      </div>

      {/* Dashboard Main Grid */}
      <div className="dashboard-grid">
        {/* Antrean Kunjungan Hari Ini */}
        <div className="card">
          <div className="card-head">
            <div>
              <span className="eyebrow">MONITORING WAKTU NYATA</span>
              <h2>Antrean &amp; Kunjungan Hari Ini</h2>
              <p>Status antrean pemeriksaan dokter dan kedatangan pasien.</p>
            </div>
            <Link href="/admin-klinik/appointments" className="btn btn-ghost sm">
              Lihat Semua →
            </Link>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Waktu &amp; No.</th>
                  <th>Pasien &amp; Pemilik</th>
                  <th>Dokter Tujuan</th>
                  <th>Layanan</th>
                  <th>Status Antrean</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <b>08:30 WIB</b>
                    <small className="text-[#236b63] font-bold block">No. A-01</small>
                  </td>
                  <td>
                    <div className="patient-cell flex items-center gap-2">
                      <div className="avatar bg-[#e1eee7] text-[#236b63] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                        M
                      </div>
                      <div>
                        <b>Milo</b>
                        <small className="text-[#758783] block">Anisa Putri (Kucing Persia)</small>
                      </div>
                    </div>
                  </td>
                  <td>drh. Andi Pratama</td>
                  <td>Check Up &amp; Telinga</td>
                  <td>
                    <Badge value="Diperiksa" />
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>09:15 WIB</b>
                    <small className="text-[#236b63] font-bold block">No. A-02</small>
                  </td>
                  <td>
                    <div className="patient-cell flex items-center gap-2">
                      <div className="avatar bg-[#f6d7cc] text-[#8e5142] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                        C
                      </div>
                      <div>
                        <b>Coco</b>
                        <small className="text-[#758783] block">Budi Santoso (Golden Retriever)</small>
                      </div>
                    </div>
                  </td>
                  <td>drh. Andi Pratama</td>
                  <td>Vaksinasi Tahunan</td>
                  <td>
                    <Badge value="Menunggu" />
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>10:00 WIB</b>
                    <small className="text-[#236b63] font-bold block">No. B-01</small>
                  </td>
                  <td>
                    <div className="patient-cell flex items-center gap-2">
                      <div className="avatar bg-[#e4e2f5] text-[#55527f] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                        B
                      </div>
                      <div>
                        <b>Bella</b>
                        <small className="text-[#758783] block">Dewi Lestari (Kucing Domestik)</small>
                      </div>
                    </div>
                  </td>
                  <td>drh. Maya Kusuma</td>
                  <td>Sterilisasi Kucing</td>
                  <td>
                    <Badge value="Menunggu" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Quick Staff Status & Alerts */}
        <div className="space-y-4">
          <div className="card">
            <div className="card-head">
              <h2>Dokter Bertugas Hari Ini</h2>
              <Link href="/admin-klinik/schedules" className="text-xs text-[#236b63] font-bold">
                Jadwal →
              </Link>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs pb-2 border-b border-[#f0f2ee]">
                <div>
                  <b>drh. Andi Pratama</b>
                  <p className="text-[#758783] text-[11px]">Shift Pagi (08:00 - 15:00)</p>
                </div>
                <Badge tone="sage">Aktif Praktik</Badge>
              </div>
              <div className="flex items-center justify-between text-xs pb-2 border-b border-[#f0f2ee]">
                <div>
                  <b>drh. Maya Kusuma</b>
                  <p className="text-[#758783] text-[11px]">Shift Siang (13:00 - 20:00)</p>
                </div>
                <Badge tone="peach">Standby</Badge>
              </div>
              <div className="flex items-center justify-between text-xs">
                <div>
                  <b>drh. Faisal Akbar</b>
                  <p className="text-[#758783] text-[11px]">Shift Malam (18:00 - 22:00)</p>
                </div>
                <Badge tone="gray">Libur</Badge>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-head">
              <h2>Peringatan Stok Obat</h2>
              <Link href="/admin-klinik/inventory" className="text-xs text-[#236b63] font-bold">
                Semua →
              </Link>
            </div>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-[#fff8eb] border border-[#ffeed0]">
                <div className="flex justify-between items-center mb-1">
                  <b className="text-[#735910]">Amoxicillin Drop 15ml</b>
                  <Badge tone="yellow">Sisa 5 Botol</Badge>
                </div>
                <p className="text-[#8c6b12] text-[11px]">Batas minimum: 15 botol. Segera buat PO.</p>
              </div>
              <div className="p-2.5 rounded-lg bg-[#fff8eb] border border-[#ffeed0]">
                <div className="flex justify-between items-center mb-1">
                  <b className="text-[#735910]">Ivermectin Injeksi</b>
                  <Badge tone="yellow">Sisa 2 Vial</Badge>
                </div>
                <p className="text-[#8c6b12] text-[11px]">Batas minimum: 10 vial. Digunakan di triage.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

