"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import Badge from "@/components/Badge";

export default function AdminKlinikLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("adminklinik@vetclinic.io");
  const [password, setPassword] = useState("klinik123");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/admin-klinik/dashboard");
  };

  return (
    <main className="login-page">
      {/* Left Art Column */}
      <section className="login-art">
        <Logo tagline="Klinik Mitra Terdaftar" />
        <div className="landscape">
          <span className="sun"></span>
          <span className="hill hill-a"></span>
          <span className="hill hill-b"></span>
          <span className="plant plant-a">✦</span>
          <span className="plant plant-b">✦</span>
        </div>
        <div className="login-copy">
          <Badge tone="peach" className="mb-3 inline-block">
            Ruang Kerja Admin Klinik
          </Badge>
          <h1>Operasional klinik tertata rapi, pelayanan hewan semakin prima.</h1>
          <p>
            Kelola akun seluruh pegawai, jam operasional, tarif layanan, monitoring resep dan antrean klinik Anda dalam satu sistem terintegrasi.
          </p>
        </div>
      </section>

      {/* Right Panel Form */}
      <section className="login-panel">
        <form className="login-card" onSubmit={handleSubmit}>
          <div className="mobile-logo">
            <Logo tagline="Admin Klinik" />
          </div>
          <div>
            <Badge tone="peach" className="mb-1 inline-block">
              Akses Pengelola Klinik
            </Badge>
            <h2>Selamat datang kembali</h2>
            <p>Masuk ke portal Admin Klinik VetClinic.io.</p>
          </div>

          <div className="field">
            <label>Email Admin Klinik</label>
            <input
              type="email"
              className="control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@klinik.com"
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
              onClick={() => alert("Simulasi: Tautan reset kata sandi dikirim ke email terdaftar.")}
              className="text-[#236b63] font-bold hover:underline"
            >
              Lupa sandi?
            </button>
          </div>

          <button type="submit" className="btn btn-primary full mt-2 justify-center">
            Masuk ke Dashboard Admin Klinik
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

