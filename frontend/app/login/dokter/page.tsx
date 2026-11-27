"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import Badge from "@/components/Badge";

export default function DokterLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("dokter@vetclinic.io");
  const [password, setPassword] = useState("dokter123");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dokter/dashboard");
  };

  return (
    <main className="login-page">
      {/* Left Clinical Column */}
      <section className="login-art clinical-art">
        <Logo tagline="Clinical Workspace • Veterinarian" />

        <div className="login-copy">
          <Badge tone="lavender" className="mb-3 inline-block">
            Clinical Workspace • Veterinarian
          </Badge>
          <h1>Lebih fokus pada pasien, lebih tenang mengelola catatan.</h1>
          <p>
            Ruang kerja dokter untuk pemeriksaan, rekam medis, peta anatomi, dan tindak lanjut yang selalu tersusun dalam satu alur terpadu.
          </p>

          {/* Clinical Glance Card */}
          <div className="glance-card">
            <div className="flex items-center justify-between text-xs font-bold text-[#174f49] border-b border-[#e7e9e5] pb-2">
              <span>Ringkasan Hari Ini</span>
              <span className="w-2 h-2 rounded-full bg-[#62d0a8]"></span>
            </div>
            <div className="glance-stats">
              <span>
                <strong>18</strong>Pasien Aktif
              </span>
              <span>
                <strong>12</strong>Pemeriksaan
              </span>
              <span>
                <strong>05</strong>Antrean
              </span>
            </div>
          </div>
        </div>

        <p className="text-xs text-[#758783] z-2 relative">VetClinic.io • Healthy Pets, Happier Lives</p>
      </section>

      {/* Right Panel Form */}
      <section className="login-panel">
        <form className="login-card" onSubmit={handleSubmit}>
          <div className="mobile-logo">
            <Logo tagline="Dokter Hewan" />
          </div>
          <div>
            <Badge tone="lavender" className="mb-1 inline-block">
              Ruang Kerja Dokter
            </Badge>
            <h2>Masuk sebagai Dokter</h2>
            <p>Gunakan akun klinis Anda untuk mengakses rekam medis pasien.</p>
          </div>

          <div className="field">
            <label>Email Dokter</label>
            <input
              type="email"
              className="control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="dokter@vetclinic.io"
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
              onClick={() => alert("Simulasi: Hubungi Admin Klinik untuk reset password dokter.")}
              className="text-[#236b63] font-bold hover:underline"
            >
              Lupa sandi?
            </button>
          </div>

          <button type="submit" className="btn btn-primary full mt-2 justify-center">
            Masuk ke Ruang Dokter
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

