"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import Badge from "@/components/Badge";

export default function ResepsionisLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("resepsionis@vetclinic.io");
  const [password, setPassword] = useState("resepsionis123");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/resepsionis/dashboard");
  };

  return (
    <main className="login-page">
      {/* Left Art Column (Pet Mascot Spec) */}
      <section
        className="login-art"
        style={{
          background:
            "radial-gradient(circle at 12% 18%, rgba(255,200,16,.22) 0 11%, transparent 28%), radial-gradient(circle at 86% 16%, rgba(220,217,242,.9) 0 15%, transparent 36%), linear-gradient(145deg, #fff9ed 0%, #fbe9df 42%, #edf7f1 100%)",
        }}
      >
        <Logo tagline="Front Desk • Resepsionis" />

        <div className="login-copy">
          <Badge tone="yellow" className="mb-3 inline-block">
            Front Desk &amp; Pendaftaran
          </Badge>
          <h1>Sambut setiap pemilik dan hewan dengan ramah dan cekatan.</h1>
          <p>
            Kelola alur kedatangan pasien, scan QR check-in aplikasi mobile pemilik hewan, cetak barcode kalung, dan atur antrean pemeriksaan dengan tertib.
          </p>
        </div>

        {/* Pet mascot illustration */}
        <div className="pet-illustration">
          <div className="pet-ear left"></div>
          <div className="pet-ear right"></div>
          <div className="pet-face">
            <i></i>
            <i></i>
            <b>⌄</b>
          </div>
        </div>

        <p className="text-xs text-[#758783] z-2 relative">Prototype UI — Portal Resepsionis VetClinic.io</p>
      </section>

      {/* Right Panel Form */}
      <section className="login-panel">
        <form className="login-card" onSubmit={handleSubmit}>
          <div className="mobile-logo">
            <Logo tagline="Resepsionis" />
          </div>
          <div>
            <Badge tone="yellow" className="mb-1 inline-block">
              Front Desk &amp; Kasir Depan
            </Badge>
            <h2>Masuk sebagai Resepsionis</h2>
            <p>Gunakan akun Resepsionis untuk membuka meja pendaftaran pasien.</p>
          </div>

          <div className="field">
            <label>Email Staf Resepsionis</label>
            <input
              type="email"
              className="control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="resepsionis@vetclinic.io"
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
              onClick={() => alert("Simulasi: Hubungi Admin Klinik untuk reset password resepsionis.")}
              className="text-[#236b63] font-bold hover:underline"
            >
              Lupa sandi?
            </button>
          </div>

          <button type="submit" className="btn btn-primary full mt-2 justify-center">
            Masuk ke Meja Resepsionis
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

