"use client";

import React from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function DokterDashboardPage() {
  return (
    <AppLayout
      title="Dashboard Dokter"
      role="dokter"
      roleName="Dokter Hewan"
      userName="Dr. Andi Pratama"
      userInitial="AP"
      active="dashboard"
    >
      {/* Welcome Banner */}
      <section
        className="welcome-banner mb-5"
        style={{
          background: "linear-gradient(135deg, #eaf3ee 0%, #f7eae5 50%, #eff2f6 100%)",
        }}
      >
        <div>
          <span className="eyebrow">SENIN, 20 OKTOBER 2025 • PRAKTIK POLI A</span>
          <h1>Selamat pagi, Dr. Andi Pratama</h1>
          <p>
            Semoga hari ini penuh dengan kebaikan dan kesembuhan hewan. Terdapat{" "}
            <b>5 pasien aktif menunggu pemeriksaan</b> Anda di ruang tunggu.
          </p>
          <div className="flex gap-2 mt-4 flex-wrap">
            <Link href="/dokter/records/exam" className="btn btn-primary sm">
              <Icon name="plus" size={14} /> Mulai Pemeriksaan Baru
            </Link>
            <Link href="/dokter/queue" className="btn btn-secondary sm">
              <Icon name="calendar" size={14} /> Buka Antrean Hari Ini
            </Link>
            <Link href="/dokter/anatomy" className="btn btn-soft sm">
              <Icon name="scan" size={14} /> Buka Peta Anatomi
            </Link>
          </div>
        </div>
        <div className="welcome-art">
          <span className="art-sun"></span>
          <span className="art-bush one"></span>
          <span className="art-bush two"></span>
        </div>
      </section>

      {/* 4 Doctor Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <div className="metric metric-sage">
          <div className="metric-icon">
            <Icon name="paw" size={16} />
          </div>
          <div>
            <span>Pasien Hari Ini</span>
            <strong>18 Pasien</strong>
            <small>+12% dari kemarin</small>
          </div>
        </div>
        <div className="metric metric-peach">
          <div className="metric-icon">
            <Icon name="file-text" size={16} />
          </div>
          <div>
            <span>Pemeriksaan Selesai</span>
            <strong>12 Kasus</strong>
            <small>6 telah difinalisasi</small>
          </div>
        </div>
        <div className="metric metric-lavender">
          <div className="metric-icon">
            <Icon name="calendar" size={16} />
          </div>
          <div>
            <span>Jadwal Berikutnya</span>
            <strong>08:30 WIB</strong>
            <small>Milo • General Check Up</small>
          </div>
        </div>
        <div className="metric metric-pink">
          <div className="metric-icon">
            <Icon name="clock" size={16} />
          </div>
          <div>
            <span>Antrean Menunggu</span>
            <strong>5 Pasien</strong>
            <small>1 perlu perhatian segera</small>
          </div>
        </div>
      </div>

      {/* Main Doctor Dashboard Grid */}
      <div className="dashboard-grid">
        {/* Jadwal Antrean Hari Ini */}
        <div className="card">
          <div className="card-head">
            <div>
              <span className="eyebrow">AGENDA PEMERIKSAAN</span>
              <h2>Antrean Pasien Anda Hari Ini</h2>
              <p>Daftar pasien yang dijadwalkan diperiksa oleh Anda.</p>
            </div>
            <Link href="/dokter/queue" className="btn btn-ghost sm">
              Lihat Semua Antrean →
            </Link>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Waktu &amp; ID</th>
                  <th>Pasien Hewan</th>
                  <th>Pemilik</th>
                  <th>Layanan</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <b>08:30 WIB</b>
                    <small className="text-[#758783] block">P0012</small>
                  </td>
                  <td>
                    <div className="patient-cell flex items-center gap-2">
                      <div className="avatar bg-[#e1eee7] text-[#236b63] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                        M
                      </div>
                      <div>
                        <b>Milo</b>
                        <small className="text-[#758783] block">Kucing Persia (Jantan, 5.2 kg)</small>
                      </div>
                    </div>
                  </td>
                  <td>Anisa Putri</td>
                  <td>Gatal Telinga &amp; Check Up</td>
                  <td>
                    <Badge value="Diperiksa" />
                  </td>
                  <td>
                    <div className="row-actions flex gap-1">
                      <Link href="/dokter/records/exam" className="btn btn-primary sm">
                        Periksa
                      </Link>
                      <Link href="/dokter/patients" className="row-action" title="Detail Pasien">
                        <Icon name="eye" size={14} />
                      </Link>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>09:15 WIB</b>
                    <small className="text-[#758783] block">P0013</small>
                  </td>
                  <td>
                    <div className="patient-cell flex items-center gap-2">
                      <div className="avatar bg-[#f6d7cc] text-[#8e5142] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                        C
                      </div>
                      <div>
                        <b>Coco</b>
                        <small className="text-[#758783] block">Golden Retriever (Betina)</small>
                      </div>
                    </div>
                  </td>
                  <td>Budi Santoso</td>
                  <td>Vaksinasi Tahunan</td>
                  <td>
                    <Badge value="Menunggu" />
                  </td>
                  <td>
                    <div className="row-actions flex gap-1">
                      <Link href="/dokter/queue" className="btn btn-secondary sm">
                        Detail
                      </Link>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>10:00 WIB</b>
                    <small className="text-[#758783] block">P0014</small>
                  </td>
                  <td>
                    <div className="patient-cell flex items-center gap-2">
                      <div className="avatar bg-[#e4e2f5] text-[#55527f] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                        B
                      </div>
                      <div>
                        <b>Bella</b>
                        <small className="text-[#758783] block">Kucing Anggora (Betina)</small>
                      </div>
                    </div>
                  </td>
                  <td>Sari Wulandari</td>
                  <td>Kontrol Pasca Rawat</td>
                  <td>
                    <Badge value="Menunggu" />
                  </td>
                  <td>
                    <div className="row-actions flex gap-1">
                      <Link href="/dokter/queue" className="btn btn-secondary sm">
                        Detail
                      </Link>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Quick Notes & Tool links */}
        <div className="space-y-4">
          <div className="card p-4">
            <h2 className="text-sm font-bold text-[#174f49] mb-3">Tindakan Cepat Dokter</h2>
            <div className="space-y-2 text-xs">
              <Link
                href="/dokter/records/exam"
                className="flex items-center justify-between p-2.5 rounded-lg border border-[#e5ebe7] hover:bg-[#f7f9f8] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Icon name="plus" size={16} className="text-[#236b63]" />
                  <b>Mulai Stepper Pemeriksaan Baru</b>
                </div>
                <Icon name="chevron-right" size={14} className="text-[#758783]" />
              </Link>
              <Link
                href="/dokter/anatomy"
                className="flex items-center justify-between p-2.5 rounded-lg border border-[#e5ebe7] hover:bg-[#f7f9f8] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Icon name="scan" size={16} className="text-[#236b63]" />
                  <b>Peta Anatomi Lesi Hewan</b>
                </div>
                <Icon name="chevron-right" size={14} className="text-[#758783]" />
              </Link>
              <Link
                href="/dokter/timeline"
                className="flex items-center justify-between p-2.5 rounded-lg border border-[#e5ebe7] hover:bg-[#f7f9f8] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Icon name="activity" size={16} className="text-[#236b63]" />
                  <b>Timeline Riwayat Medis Pasien</b>
                </div>
                <Icon name="chevron-right" size={14} className="text-[#758783]" />
              </Link>
            </div>
          </div>

          <div className="card p-4">
            <h2 className="text-sm font-bold text-[#174f49] mb-2">Pemberitahuan Medis</h2>
            <div className="space-y-2 text-xs text-[#51635d]">
              <div className="p-2 rounded bg-[#f7f9f8] border-l-2 border-[#236b63]">
                <p className="font-semibold text-[#174f49]">Hasil Lab Pasien Milo</p>
                <span className="text-[11px] text-[#758783]">Kerokan telinga menunjukkan Otodectes cynotis (+)</span>
              </div>
              <div className="p-2 rounded bg-[#f7f9f8] border-l-2 border-[#ffc83d]">
                <p className="font-semibold text-[#174f49]">Stok Vaksin Rabies</p>
                <span className="text-[11px] text-[#758783]">Tersisa 8 dosis di kulkas farmasi</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

