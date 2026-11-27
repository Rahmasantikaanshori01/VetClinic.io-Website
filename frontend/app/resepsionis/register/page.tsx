"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function ResepsionisRegisterPage() {
  const router = useRouter();
  const [ownerName, setOwnerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const [petName, setPetName] = useState("");
  const [species, setSpecies] = useState("Kucing");
  const [breed, setBreed] = useState("");
  const [gender, setGender] = useState("Jantan");
  const [age, setAge] = useState("");
  const [service, setService] = useState("Pemeriksaan Umum");
  const [doctor, setDoctor] = useState("drh. Andi Pratama");

  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => {
      router.push("/resepsionis/queue");
    }, 1500);
  };

  return (
    <AppLayout
      title="Pendaftaran Pasien"
      role="resepsionis"
      roleName="Front Desk / Resepsionis"
      userName="Siti Nurhaliza"
      userInitial="SN"
      active="register"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">ALUR PENDAFTARAN RESEPSIONIS</span>
          <h1>Pendaftaran Pasien Baru</h1>
          <p>Lengkapi data pemilik, identitas hewan, dan jadwal kunjungan dalam satu formulir.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Section 1: Pemilik */}
        <div className="card p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-[#f0f2ee] pb-3">
            <span className="w-6 h-6 rounded-full bg-[#236b63] text-white text-xs font-bold grid place-items-center">
              1
            </span>
            <h2 className="text-base font-bold text-[#174f49]">Data Pemilik Pasien</h2>
          </div>

          <div className="field-grid">
            <div className="field">
              <label>Nama Lengkap Pemilik *</label>
              <input
                type="text"
                className="control"
                placeholder="Contoh: Anisa Putri"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label>Nomor WhatsApp *</label>
              <input
                type="tel"
                className="control"
                placeholder="0812-xxxx-xxxx"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label>Email Pemilik</label>
              <input
                type="email"
                className="control"
                placeholder="anisa@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Alamat Rumah</label>
              <input
                type="text"
                className="control"
                placeholder="Jl. Ciumbuleuit No. 42, Bandung"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Section 2: Data Hewan */}
        <div className="card p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-[#f0f2ee] pb-3">
            <span className="w-6 h-6 rounded-full bg-[#8e5142] text-white text-xs font-bold grid place-items-center">
              2
            </span>
            <h2 className="text-base font-bold text-[#174f49]">Data Pasien Hewan</h2>
          </div>

          <div className="field-grid">
            <div className="field">
              <label>Nama Hewan *</label>
              <input
                type="text"
                className="control"
                placeholder="Contoh: Milo"
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label>Spesies *</label>
              <select className="control" value={species} onChange={(e) => setSpecies(e.target.value)}>
                <option>Kucing</option>
                <option>Anjing</option>
                <option>Kelinci</option>
                <option>Burung</option>
                <option>Lainnya</option>
              </select>
            </div>
            <div className="field">
              <label>Ras / Breed</label>
              <input
                type="text"
                className="control"
                placeholder="Contoh: Persia, Anggora"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Jenis Kelamin</label>
              <select className="control" value={gender} onChange={(e) => setGender(e.target.value)}>
                <option>Jantan</option>
                <option>Betina</option>
              </select>
            </div>
            <div className="field">
              <label>Estimasi Usia</label>
              <input
                type="text"
                className="control"
                placeholder="Contoh: 2 Tahun 4 Bulan"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Layanan yang Dituju</label>
              <select className="control" value={service} onChange={(e) => setService(e.target.value)}>
                <option>Pemeriksaan Umum &amp; Konsultasi</option>
                <option>Vaksinasi Rabies / Core</option>
                <option>Grooming &amp; Mandi Sehat</option>
                <option>Sterilisasi Bedah</option>
              </select>
            </div>
            <div className="field">
              <label>Dokter Hewan yang Dipilih</label>
              <select className="control" value={doctor} onChange={(e) => setDoctor(e.target.value)}>
                <option>drh. Andi Pratama</option>
                <option>drh. Maya Kusuma</option>
                <option>drh. Faisal Akbar</option>
              </select>
            </div>
          </div>
        </div>

        {saved && (
          <div className="p-4 bg-[#e1eee7] text-[#236b63] rounded-xl font-bold text-center text-sm">
            ✓ Pasien Baru Berhasil Didaftarkan! Nomor antrean dibuat otomatis.
          </div>
        )}

        <div className="flex justify-end gap-3">
          <Link href="/resepsionis/dashboard" className="btn btn-secondary">
            Batal
          </Link>
          <button type="submit" className="btn btn-primary">
            <Icon name="check" size={15} /> Simpan &amp; Masukkan ke Antrean
          </button>
        </div>
      </form>
    </AppLayout>
  );
}

