"use client";

import React from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function SuperAdminDashboardPage() {
  return (
    <AppLayout
      title="Dashboard Platform"
      role="super-admin"
      roleName="Super Admin"
      userName="Dina Maharani"
      userInitial="DM"
      active="dashboard"
    >
      {/* Welcome Banner with Landscape Art */}
      <section className="welcome-banner mb-5">
        <div>
          <span className="eyebrow">RABU, 18 JUNI 2025</span>
          <h1>Selamat pagi, Super Admin</h1>
          <p>
            Platform VetClinic.io berjalan normal di seluruh cabang. Terdapat{" "}
            <b>3 permohonan pendaftaran klinik baru</b> yang memerlukan verifikasi dan persetujuan Anda hari ini.
          </p>
          <div className="flex gap-2 mt-4 flex-wrap">
            <Link href="/super-admin/clinics" className="btn btn-primary sm">
              <Icon name="clinics" size={14} /> Tinjau Permohonan Klinik (3)
            </Link>
            <Link href="/super-admin/users" className="btn btn-secondary sm">
              <Icon name="plus" size={14} /> Tambah Pengguna
            </Link>
            <Link href="/super-admin/reports" className="btn btn-soft sm">
              <Icon name="reports" size={14} /> Laporan Eksekutif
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
            <Icon name="clinics" size={16} />
          </div>
          <div>
            <span>Klinik Terdaftar</span>
            <strong>48</strong>
            <small>+3 bulan ini</small>
          </div>
        </div>
        <div className="metric metric-peach">
          <div className="metric-icon">
            <Icon name="clock" size={16} />
          </div>
          <div>
            <span>Menunggu Approval</span>
            <strong>3</strong>
            <small>Perlu verifikasi</small>
          </div>
        </div>
        <div className="metric metric-lavender">
          <div className="metric-icon">
            <Icon name="doctors" size={16} />
          </div>
          <div>
            <span>Total Dokter Aktif</span>
            <strong>184</strong>
            <small>98.2% aktif</small>
          </div>
        </div>
        <div className="metric metric-pink">
          <div className="metric-icon">
            <Icon name="paw" size={16} />
          </div>
          <div>
            <span>Pasien Terdaftar</span>
            <strong>12.840</strong>
            <small>+142 minggu ini</small>
          </div>
        </div>
        <div className="metric metric-yellow">
          <div className="metric-icon">
            <Icon name="calendar" size={16} />
          </div>
          <div>
            <span>Kunjungan Hari Ini</span>
            <strong>418</strong>
            <small>Di 48 klinik</small>
          </div>
        </div>
        <div className="metric metric-sage">
          <div className="metric-icon">
            <Icon name="security" size={16} />
          </div>
          <div>
            <span>Platform Uptime</span>
            <strong>99.98%</strong>
            <small>SLA Prima</small>
          </div>
        </div>
      </div>

      {/* Main Dashboard Two-Column Grid */}
      <div className="dashboard-grid">
        {/* Left: Pendaftaran Klinik Menunggu Persetujuan */}
        <div className="card">
          <div className="card-head">
            <div>
              <span className="eyebrow">VERIFIKASI &amp; PERSETUJUAN</span>
              <h2>Permohonan Pendaftaran Klinik Terbaru</h2>
              <p>Tinjau kelengkapan dokumen izin operasional sebelum menyetujui klinik.</p>
            </div>
            <Link href="/super-admin/clinics" className="btn btn-ghost sm">
              Lihat Semua →
            </Link>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Nama Klinik</th>
                  <th>Penanggung Jawab</th>
                  <th>Kota &amp; Kontak</th>
                  <th>Status Izin</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <b>Klinik Hewan Sahabat Satwa</b>
                    <small className="text-[#758783] block">No. Registrasi: REG-KL-2025-081</small>
                  </td>
                  <td>drh. Budi Setiawan</td>
                  <td>Bandung • 0812-4455-6677</td>
                  <td>
                    <Badge value="Menunggu" />
                  </td>
                  <td>
                    <div className="row-actions">
                      <Link href="/super-admin/clinics" className="btn btn-primary sm" title="Tinjau & Setujui">
                        Tinjau
                      </Link>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>PetCare Vet Center Kemang</b>
                    <small className="text-[#758783] block">No. Registrasi: REG-KL-2025-080</small>
                  </td>
                  <td>drh. Maya Anggraini</td>
                  <td>Jakarta Selatan • 0813-8899-0011</td>
                  <td>
                    <Badge value="Menunggu" />
                  </td>
                  <td>
                    <div className="row-actions">
                      <Link href="/super-admin/clinics" className="btn btn-primary sm" title="Tinjau & Setujui">
                        Tinjau
                      </Link>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>Surabaya Animal Health Clinic</b>
                    <small className="text-[#758783] block">No. Registrasi: REG-KL-2025-079</small>
                  </td>
                  <td>drh. Hendra Gunawan</td>
                  <td>Surabaya • 0817-2233-4455</td>
                  <td>
                    <Badge value="Menunggu" />
                  </td>
                  <td>
                    <div className="row-actions">
                      <Link href="/super-admin/clinics" className="btn btn-primary sm" title="Tinjau & Setujui">
                        Tinjau
                      </Link>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>VetClinic Cabang Dago</b>
                    <small className="text-[#758783] block">No. Registrasi: REG-KL-2025-062</small>
                  </td>
                  <td>drh. Andi Pratama</td>
                  <td>Bandung • 0812-7788-9900</td>
                  <td>
                    <Badge value="Aktif" />
                  </td>
                  <td>
                    <div className="row-actions">
                      <Link href="/super-admin/clinics" className="btn btn-secondary sm">
                        Detail
                      </Link>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Distribusi & Aktivitas Platform */}
        <div className="space-y-4">
          {/* Donut Status Klinik */}
          <div className="card text-center">
            <div className="card-head">
              <h2>Status Operasional Klinik</h2>
            </div>
            <div className="donut">
              <div>
                <strong>48</strong>
                <span>Total Mitra</span>
              </div>
            </div>
            <div className="chart-legend text-left px-4">
              <p>
                <span className="dot teal"></span> 42 Klinik Aktif <b>87.5%</b>
              </p>
              <p>
                <span className="dot yellow"></span> 3 Menunggu Verifikasi <b>6.3%</b>
              </p>
              <p>
                <span className="dot peach"></span> 2 Masa Percobaan <b>4.2%</b>
              </p>
              <p>
                <span className="dot red"></span> 1 Nonaktif Sementara <b>2.0%</b>
              </p>
            </div>
          </div>

          {/* Audit Aktivitas Cepat */}
          <div className="card">
            <div className="card-head">
              <h2>Audit Aktivitas Platform</h2>
              <Link href="/super-admin/audit-logs" className="text-xs text-[#236b63] font-bold">
                Semua →
              </Link>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-xs border-b border-[#f0f2ee] pb-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#e1eee7] text-[#236b63] grid place-items-center flex-none">
                  <Icon name="check" size={13} />
                </div>
                <div>
                  <b>Klinik Dago diaktifkan</b>
                  <p className="text-[#758783] text-[11px]">Verifikasi perizinan disetujui Super Admin</p>
                  <small className="text-[#858c88]">24 menit lalu</small>
                </div>
              </div>
              <div className="flex items-start gap-3 text-xs border-b border-[#f0f2ee] pb-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#f6d7cc] text-[#8e5142] grid place-items-center flex-none">
                  <Icon name="plus" size={13} />
                </div>
                <div>
                  <b>Permohonan baru: Sahabat Satwa</b>
                  <p className="text-[#758783] text-[11px]">Dokumen izin klinik diunggah via portal mitra</p>
                  <small className="text-[#858c88]">2 jam lalu</small>
                </div>
              </div>
              <div className="flex items-start gap-3 text-xs">
                <div className="w-7 h-7 rounded-lg bg-[#e4e2f5] text-[#55527f] grid place-items-center flex-none">
                  <Icon name="shield" size={13} />
                </div>
                <div>
                  <b>Kebijakan password diperbarui</b>
                  <p className="text-[#758783] text-[11px]">Enkripsi MFA diaktifkan untuk semua Admin</p>
                  <small className="text-[#858c88]">Kemarin, 14:20</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

