"use client";

import React from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function ResepsionisErrorsPage() {
  return (
    <AppLayout
      title="Peringatan & Error QR"
      role="resepsionis"
      roleName="Front Desk / Resepsionis"
      userName="Siti Nurhaliza"
      userInitial="SN"
      active="scanner"
    >
      <div className="max-w-xl mx-auto py-8 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-[#fde8e8] text-[#e74c3c] mx-auto grid place-items-center">
          <Icon name="alert-triangle" size={32} />
        </div>

        <h1 className="text-2xl font-bold text-[#174f49]">Kode QR Tidak Dikenali</h1>
        <p className="text-sm text-[#758783] leading-relaxed">
          Kode QR yang dipindai tidak terdaftar dalam sistem database VetClinic.io atau tiket kunjungan sudah kedaluwarsa.
        </p>

        <div className="card p-4 text-left text-xs bg-[#fffaf0] border-[#fed7aa] space-y-2">
          <h2 className="font-bold text-[#9a3412]">Langkah Penyelesaian yang Disarankan:</h2>
          <ul className="list-disc list-inside space-y-1 text-[#7c2d12]">
            <li>Periksa pencahayaan dan pastikan kamera tegak lurus dengan barcode.</li>
            <li>Cari nama hewan atau pemilik secara manual melalui halaman pendaftaran.</li>
            <li>Jika pasien merupakan kunjungan perdana, lakukan registrasi pasien baru.</li>
          </ul>
        </div>

        <div className="flex justify-center gap-3 pt-2">
          <Link href="/resepsionis/scanner" className="btn btn-secondary">
            Coba Pindai Ulang
          </Link>
          <Link href="/resepsionis/register" className="btn btn-primary">
            Daftarkan Pasien Baru Manual
          </Link>
        </div>
      </div>
    </AppLayout>
  );
}

