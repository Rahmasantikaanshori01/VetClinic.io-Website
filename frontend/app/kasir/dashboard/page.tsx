"use client";

import React from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function KasirDashboardPage() {
  return (
    <AppLayout
      title="Dashboard Kasir"
      role="kasir"
      roleName="Kasir / Billing Staff"
      userName="Dewi Anggraini"
      userInitial="DA"
      active="dashboard"
    >
      {/* Welcome Header */}
      <section
        className="welcome-banner mb-5"
        style={{
          background: "linear-gradient(135deg, #fbf4f2 0%, #fae6df 50%, #f0f4f2 100%)",
        }}
      >
        <div>
          <span className="eyebrow">POS &amp; BILLING KASIR • SENIN, 20 OKTOBER 2025</span>
          <h1>Selamat Pagi, Dewi Anggraini</h1>
          <p>
            Terdapat <b>3 tagihan pending</b> dari ruang periksa dokter dan farmasi yang siap diproses pembayarannya.
          </p>
          <div className="flex gap-2 mt-4 flex-wrap">
            <Link href="/kasir/transactions" className="btn btn-primary sm">
              <Icon name="receipt" size={14} /> Tagihan Menunggu (3)
            </Link>
            <Link href="/kasir/transactions/new" className="btn btn-secondary sm">
              <Icon name="plus" size={14} /> Buat Tagihan Baru
            </Link>
            <Link href="/kasir/reports" className="btn btn-soft sm">
              <Icon name="reports" size={14} /> Laporan Kas Harian
            </Link>
          </div>
        </div>
        <div className="welcome-art">
          <span className="art-sun"></span>
          <span className="art-bush one"></span>
          <span className="art-bush two"></span>
        </div>
      </section>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <div className="metric metric-sage">
          <div className="metric-icon">
            <Icon name="receipt" size={16} />
          </div>
          <div>
            <span>Pendapatan Hari Ini</span>
            <strong>Rp 4.850.000</strong>
            <small>+18% target harian</small>
          </div>
        </div>
        <div className="metric metric-peach">
          <div className="metric-icon">
            <Icon name="check" size={16} />
          </div>
          <div>
            <span>Transaksi Selesai</span>
            <strong>18 Invoice</strong>
            <small>Tunai, QRIS, &amp; Kartu</small>
          </div>
        </div>
        <div className="metric metric-lavender">
          <div className="metric-icon">
            <Icon name="clock" size={16} />
          </div>
          <div>
            <span>Tagihan Pending</span>
            <strong>3 Siap Bayar</strong>
            <small>Total: Rp 825.000</small>
          </div>
        </div>
        <div className="metric metric-yellow">
          <div className="metric-icon">
            <Icon name="scan" size={16} />
          </div>
          <div>
            <span>Metode Terfavorit</span>
            <strong>QRIS Dinamis</strong>
            <small>62% total transaksi</small>
          </div>
        </div>
      </div>

      {/* Main Table: Antrean Tagihan & Pembayaran */}
      <div className="card">
        <div className="card-head">
          <div>
            <span className="eyebrow">POS KASIR</span>
            <h2>Antrean Tagihan &amp; Pembayaran Pasien</h2>
            <p>Invoice yang diteruskan dari pemeriksaan dokter dan dispensing farmasi.</p>
          </div>
          <Link href="/kasir/transactions" className="btn btn-ghost sm">
            Semua Tagihan →
          </Link>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>No. Invoice</th>
                <th>Pasien &amp; Pemilik</th>
                <th>Rincian Layanan &amp; Resep</th>
                <th>Total Tagihan</th>
                <th>Status</th>
                <th>Aksi Pembayaran</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <b className="text-[#236b63] font-mono">INV-2025-1020</b>
                </td>
                <td>
                  <div className="patient-cell flex items-center gap-2">
                    <div className="avatar bg-[#f6d7cc] text-[#8e5142] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                      M
                    </div>
                    <div>
                      <b>Milo</b>
                      <small className="text-[#758783] block">Anisa Putri</small>
                    </div>
                  </div>
                </td>
                <td>Pemeriksaan Telinga + Ivermectin + Amoxicillin</td>
                <td>
                  <b className="text-[#174f49] text-sm">Rp 375.000</b>
                </td>
                <td>
                  <Badge tone="yellow">Menunggu Pembayaran</Badge>
                </td>
                <td>
                  <Link href="/kasir/payment" className="btn btn-primary sm">
                    <Icon name="credit-card" size={14} /> Bayar Sekarang
                  </Link>
                </td>
              </tr>
              <tr>
                <td>
                  <b className="text-[#236b63] font-mono">INV-2025-1019</b>
                </td>
                <td>
                  <div className="patient-cell flex items-center gap-2">
                    <div className="avatar bg-[#e1eee7] text-[#236b63] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                      C
                    </div>
                    <div>
                      <b>Coco</b>
                      <small className="text-[#758783] block">Budi Santoso</small>
                    </div>
                  </div>
                </td>
                <td>Vaksinasi Rabies + Nutri-Plus Gel</td>
                <td>
                  <b className="text-[#174f49] text-sm">Rp 290.000</b>
                </td>
                <td>
                  <Badge tone="yellow">Menunggu Pembayaran</Badge>
                </td>
                <td>
                  <Link href="/kasir/payment" className="btn btn-primary sm">
                    <Icon name="credit-card" size={14} /> Bayar Sekarang
                  </Link>
                </td>
              </tr>
              <tr>
                <td>
                  <b className="text-[#236b63] font-mono">INV-2025-1018</b>
                </td>
                <td>
                  <div className="patient-cell flex items-center gap-2">
                    <div className="avatar bg-[#e4e2f5] text-[#55527f] w-7 h-7 rounded-full grid place-items-center font-bold text-xs">
                      B
                    </div>
                    <div>
                      <b>Bella</b>
                      <small className="text-[#758783] block">Sari Wulandari</small>
                    </div>
                  </div>
                </td>
                <td>Check Up Rutin + Tetes Obat</td>
                <td>
                  <b className="text-[#236b63] text-sm">Rp 160.000</b>
                </td>
                <td>
                  <Badge tone="green">Lunas (QRIS)</Badge>
                </td>
                <td>
                  <Link href="/kasir/receipt" className="btn btn-secondary sm">
                    <Icon name="printer" size={14} /> Cetak Struk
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

