"use client";

import React from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function KasirHistoryPage() {
  return (
    <AppLayout
      title="Riwayat Transaksi"
      role="kasir"
      roleName="Kasir / Billing Staff"
      userName="Dewi Anggraini"
      userInitial="DA"
      active="history"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">HISTORI LOG PEMBAYARAN</span>
          <h1>Riwayat Transaksi Kasir</h1>
          <p>Catatan seluruh pembayaran lunas yang telah diproses di meja kasir.</p>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>No. Invoice</th>
                <th>Waktu</th>
                <th>Pasien</th>
                <th>Pemilik</th>
                <th>Metode</th>
                <th>Total</th>
                <th>Status</th>
                <th>Struk</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b className="font-mono text-[#236b63]">INV-2025-1020</b></td>
                <td>20 Okt 2025, 09:40</td>
                <td>Milo (Persia)</td>
                <td>Anisa Putri</td>
                <td>QRIS Dinamis</td>
                <td><b>Rp 375.000</b></td>
                <td><Badge value="Lunas" /></td>
                <td>
                  <Link href="/kasir/receipt" className="btn btn-secondary sm">
                    <Icon name="printer" size={13} /> Cetak
                  </Link>
                </td>
              </tr>
              <tr>
                <td><b className="font-mono text-[#236b63]">INV-2025-1018</b></td>
                <td>20 Okt 2025, 10:20</td>
                <td>Bella (Anggora)</td>
                <td>Sari Wulandari</td>
                <td>Tunai (Cash)</td>
                <td><b>Rp 160.000</b></td>
                <td><Badge value="Lunas" /></td>
                <td>
                  <Link href="/kasir/receipt" className="btn btn-secondary sm">
                    <Icon name="printer" size={13} /> Cetak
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

