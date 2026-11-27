import React from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import Badge from "@/components/Badge";

export default function Home() {
  return (
    <div className="bg-[#f7f7f2] text-[#263331] min-h-screen py-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex justify-center mb-4">
            <Logo tagline="Platform Manajemen Klinik Hewan Terpadu" />
          </div>
          <div className="inline-block bg-[#ffc83d]/25 text-[#735910] text-[11px] font-extrabold uppercase px-3.5 py-1 rounded-full mb-3 tracking-wider">
            Navigasi Sementara • Preview Frontend
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#174f49] mb-2 font-['Manrope']">
            FRONTEND PREVIEW MENU
          </h1>
          <p className="text-sm text-[#758783] max-w-xl mx-auto leading-relaxed">
            Halaman ini disiapkan sementara khusus untuk memudahkan pengujian seluruh 7 role frontend VetClinic.io sesuai prototipe Figma. Desain Landing Page publik resmi belum tersedia dan akan diimplementasikan setelah dirilis.
          </p>
        </div>

        {/* 7 Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {/* 1. Super Admin */}
          <div className="card p-5 hover:border-[#236b63] transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#e1eee7] text-[#236b63] grid place-items-center flex-none">
                  <Icon name="shield" size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold text-[#236b63] uppercase tracking-wider">
                    Platform Level
                  </span>
                  <h2 className="text-base font-bold text-[#174f49]">1. Super Admin</h2>
                </div>
              </div>
              <Badge tone="sage">Pengelola Platform</Badge>
            </div>
            <p className="text-xs text-[#758783] mb-4">
              Statistik platform, persetujuan &amp; pendaftaran klinik baru, monitoring klinik terdaftar, pengaturan sistem &amp; audit logs.
            </p>
            <div className="flex gap-2">
              <Link href="/super-admin/login" className="btn btn-primary flex-1 text-center justify-center">
                Buka Login Super Admin
              </Link>
              <Link href="/super-admin/dashboard" className="btn btn-secondary" title="Langsung ke Dashboard">
                Dashboard →
              </Link>
            </div>
          </div>

          {/* 2. Admin Klinik */}
          <div className="card p-5 hover:border-[#236b63] transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#f6d7cc] text-[#8e5142] grid place-items-center flex-none">
                  <Icon name="building" size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold text-[#8e5142] uppercase tracking-wider">
                    Klinik Operasional
                  </span>
                  <h2 className="text-base font-bold text-[#174f49]">2. Admin Klinik</h2>
                </div>
              </div>
              <Badge tone="peach">Pengelola Klinik</Badge>
            </div>
            <p className="text-xs text-[#758783] mb-4">
              Manajemen akun staf &amp; role, jadwal jam operasional, master layanan &amp; tarif, monitoring persediaan obat, antrean &amp; laporan klinik.
            </p>
            <div className="flex gap-2">
              <Link href="/login/admin-klinik" className="btn btn-primary flex-1 text-center justify-center">
                Buka Login Admin Klinik
              </Link>
              <Link href="/admin-klinik/dashboard" className="btn btn-secondary" title="Langsung ke Dashboard">
                Dashboard →
              </Link>
            </div>
          </div>

          {/* 3. Dokter Hewan */}
          <div className="card p-5 hover:border-[#236b63] transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#e4e2f5] text-[#55527f] grid place-items-center flex-none">
                  <Icon name="stethoscope" size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold text-[#55527f] uppercase tracking-wider">
                    Ruang Kerja Medis
                  </span>
                  <h2 className="text-base font-bold text-[#174f49]">3. Dokter Hewan</h2>
                </div>
              </div>
              <Badge tone="lavender">Veterinarian</Badge>
            </div>
            <p className="text-xs text-[#758783] mb-4">
              Antrean pemeriksaan, rekam medis interaktif (stepper 4 tahap), peta anatomi hewan, diagnosis, tindakan, resep &amp; timeline kesehatan.
            </p>
            <div className="flex gap-2">
              <Link href="/login/dokter" className="btn btn-primary flex-1 text-center justify-center">
                Buka Login Dokter
              </Link>
              <Link href="/dokter/dashboard" className="btn btn-secondary" title="Langsung ke Dashboard">
                Dashboard →
              </Link>
            </div>
          </div>

          {/* 4. Paramedis */}
          <div className="card p-5 hover:border-[#236b63] transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#e1eee7] text-[#236b63] grid place-items-center flex-none">
                  <Icon name="paw" size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold text-[#236b63] uppercase tracking-wider">
                    Pemeriksaan Awal
                  </span>
                  <h2 className="text-base font-bold text-[#174f49]">4. Paramedis</h2>
                </div>
              </div>
              <Badge tone="sage">Triage Klinis</Badge>
            </div>
            <p className="text-xs text-[#758783] mb-4">
              Antrean triage, pencatatan tanda vital (BB, suhu, keluhan awal, kondisi fisik), riwayat pemeriksaan awal sebelum dokter.
            </p>
            <div className="flex gap-2">
              <Link href="/login/paramedis" className="btn btn-primary flex-1 text-center justify-center">
                Buka Login Paramedis
              </Link>
              <Link href="/paramedis/dashboard" className="btn btn-secondary" title="Langsung ke Dashboard">
                Dashboard →
              </Link>
            </div>
          </div>

          {/* 5. Resepsionis */}
          <div className="card p-5 hover:border-[#236b63] transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#fff0be] text-[#735910] grid place-items-center flex-none">
                  <Icon name="calendar" size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold text-[#735910] uppercase tracking-wider">
                    Front Desk
                  </span>
                  <h2 className="text-base font-bold text-[#174f49]">5. Resepsionis</h2>
                </div>
              </div>
              <Badge tone="yellow">Front Office</Badge>
            </div>
            <p className="text-xs text-[#758783] mb-4">
              Pendaftaran pasien baru, QR scanner check-in kedatangan, cetak barcode kalung, pengelolaan jadwal &amp; pemanggilan antrean.
            </p>
            <div className="flex gap-2">
              <Link href="/login/resepsionis" className="btn btn-primary flex-1 text-center justify-center">
                Buka Login Resepsionis
              </Link>
              <Link href="/resepsionis/dashboard" className="btn btn-secondary" title="Langsung ke Dashboard">
                Dashboard →
              </Link>
            </div>
          </div>

          {/* 6. Apoteker */}
          <div className="card p-5 hover:border-[#236b63] transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#e1eee7] text-[#236b63] grid place-items-center flex-none">
                  <Icon name="pill" size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold text-[#236b63] uppercase tracking-wider">
                    Farmasi Klinik
                  </span>
                  <h2 className="text-base font-bold text-[#174f49]">6. Apoteker</h2>
                </div>
              </div>
              <Badge tone="sage">Apoteker</Badge>
            </div>
            <p className="text-xs text-[#758783] mb-4">
              Resep digital masuk, penyiapan obat, penyerahan obat ke pasien, manajemen stok &amp; batch, peringatan kedaluwarsa &amp; laporan farmasi.
            </p>
            <div className="flex gap-2">
              <Link href="/login/apoteker" className="btn btn-primary flex-1 text-center justify-center">
                Buka Login Apoteker
              </Link>
              <Link href="/apoteker/dashboard" className="btn btn-secondary" title="Langsung ke Dashboard">
                Dashboard →
              </Link>
            </div>
          </div>

          {/* 7. Kasir */}
          <div className="card p-5 hover:border-[#236b63] transition-all md:col-span-2 md:max-w-md md:mx-auto w-full">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#f5e3df] text-[#81524e] grid place-items-center flex-none">
                  <Icon name="receipt" size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold text-[#81524e] uppercase tracking-wider">
                    Kasir &amp; Billing
                  </span>
                  <h2 className="text-base font-bold text-[#174f49]">7. Kasir</h2>
                </div>
              </div>
              <Badge tone="pink">Billing &amp; Kasir</Badge>
            </div>
            <p className="text-xs text-[#758783] mb-4">
              Daftar tagihan layanan &amp; resep, konfirmasi pembayaran (Tunai, QRIS, Transfer, Debit), cetak struk pembayaran &amp; laporan keuangan.
            </p>
            <div className="flex gap-2">
              <Link href="/login/kasir" className="btn btn-primary flex-1 text-center justify-center">
                Buka Login Kasir
              </Link>
              <Link href="/kasir/dashboard" className="btn btn-secondary" title="Langsung ke Dashboard">
                Dashboard →
              </Link>
            </div>
          </div>
        </div>

        {/* Feature Highlights Quick Links */}
        <div className="card p-5 mb-8 bg-white/90">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#236b63] mb-3">
            Fitur Spesial Prototipe Figma
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <Link
              href="/dokter/anatomy"
              className="p-2.5 rounded-lg border border-[#e5ebe7] hover:border-[#236b63] hover:bg-[#f7f9f8] transition-all"
            >
              <span className="font-bold text-[#174f49] block">Peta Anatomi</span>
              <span className="text-[11px] text-[#758783]">Dokter Hewan</span>
            </Link>
            <Link
              href="/resepsionis/scanner"
              className="p-2.5 rounded-lg border border-[#e5ebe7] hover:border-[#236b63] hover:bg-[#f7f9f8] transition-all"
            >
              <span className="font-bold text-[#174f49] block">QR Scanner</span>
              <span className="text-[11px] text-[#758783]">Resepsionis</span>
            </Link>
            <Link
              href="/apoteker/stock/risk"
              className="p-2.5 rounded-lg border border-[#e5ebe7] hover:border-[#236b63] hover:bg-[#f7f9f8] transition-all"
            >
              <span className="font-bold text-[#174f49] block">Risiko Obat</span>
              <span className="text-[11px] text-[#758783]">Apoteker Farmasi</span>
            </Link>
            <Link
              href="/kasir/receipt"
              className="p-2.5 rounded-lg border border-[#e5ebe7] hover:border-[#236b63] hover:bg-[#f7f9f8] transition-all"
            >
              <span className="font-bold text-[#174f49] block">Struk Thermal 80mm</span>
              <span className="text-[11px] text-[#758783]">Kasir Billing</span>
            </Link>
          </div>
        </div>

        {/* Footer Notice */}
        <div className="card p-4 text-center bg-[#f4f7f5] border-[#dcebe4]">
          <p className="text-xs text-[#51635d]">
            <strong>Catatan Pengembang:</strong> Seluruh halaman di atas mengimplementasikan visual Figma secara presisi dengan struktur terpisah per role (7 Login + 7 Dashboard). Autentikasi dan database adalah mock/simulasi frontend interaktif.
          </p>
        </div>
      </div>
    </div>
  );
}
