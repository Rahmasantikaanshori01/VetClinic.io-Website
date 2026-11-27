"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import Badge from "@/components/Badge";

export default function ApotekerLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("apoteker@vetclinic.io");
  const [password, setPassword] = useState("apoteker123");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/apoteker/dashboard");
  };

  return (
    <main className="login-page">
      {/* Left Art Column */}
      <section
        className="login-art"
        style={{
          background: "linear-gradient(135deg, #eef5f1 0%, #f6e8e2 50%, #eff2f6 100%)",
        }}
      >
        <Logo tagline="Farmasi & Persediaan Obat" />

        <div className="login-copy">
          <Badge tone="sage" className="mb-3 inline-block">
            Farmasi &amp; Apotek Klinik
          </Badge>
          <h1>Akurasi penyiapan resep, ketertiban persediaan obat.</h1>
          <p>
            Kelola resep digital langsung dari dokter, verifikasi dosis, pantau ketersediaan batch &amp; kedaluwarsa, dan pastikan keselamatan terapi setiap hewan.
          </p>
        </div>

        <div className="sidebar-tip max-w-sm mb-6">
          <Icon name="pill" size={24} className="text-[#236b63] mb-2" />
          <p className="text-xs font-bold text-[#174f49]">
            Sistem stok otomatis terhubung dengan rekam medis dokter dan kasir klinik.
          </p>
        </div>

        <p className="text-xs text-[#758783] z-2 relative">VetClinic.io • Farmasi Terpadu</p>
      </section>

      {/* Right Panel Form */}
      <section className="login-panel">
        <form className="login-card" onSubmit={handleSubmit}>
          <div className="mobile-logo">
            <Logo tagline="Apoteker" />
          </div>
          <div>
            <Badge tone="sage" className="mb-1 inline-block">
              Farmasi &amp; Obat
            </Badge>
            <h2>Masuk sebagai Apoteker</h2>
            <p>Gunakan akun Apoteker untuk mengelola resep dan stok obat.</p>
          </div>

          <div className="field">
            <label>Email Apoteker</label>
            <input
              type="email"
              className="control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="apoteker@vetclinic.io"
              required
            />
          </div>

          <div className="field">
            <label>Kata Sandi</label>
            <div className="password-box relative">
              <input
                type={showPassword ? "text" : "password"}
                className="control pr-10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="toggle-pwd absolute right-2.5 top-1/2 -translate-y-1/2 text-[#758783] hover:text-[#236b63]"
                aria-label="Tampilkan kata sandi"
                onClick={() => setShowPassword(!showPassword)}
              >
                <Icon name={showPassword ? "eye-off" : "eye"} size={17} />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="check-row flex items-center gap-2 cursor-pointer">
              <input type="checkbox" defaultChecked className="accent-[#236b63]" />
              <span className="text-[#51635d]">Ingat saya di perangkat ini</span>
            </label>
            <button
              type="button"
              onClick={() => alert("Simulasi: Hubungi Admin Klinik untuk reset password apoteker.")}
              className="text-[#236b63] font-bold hover:underline"
            >
              Lupa sandi?
            </button>
          </div>

          <button type="submit" className="btn btn-primary full mt-2 justify-center">
            Masuk ke Instalasi Farmasi
          </button>

          <div className="text-center mt-3">
            <Link href="/" className="text-xs text-[#758783] hover:text-[#236b63]">
              ← Kembali ke Preview Menu
            </Link>
          </div>

          <small className="text-center text-[11px] text-[#858c88] mt-2 block">
            Akses ini merupakan preview antarmuka frontend VetClinic.io.
          </small>
        </form>
      </section>
    </main>
  );
}

