"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function ParamedisTriageExamPage() {
  const router = useRouter();
  const [weight, setWeight] = useState("5.2");
  const [temp, setTemp] = useState("38.4");
  const [heartRate, setHeartRate] = useState("132");
  const [respRate, setRespRate] = useState("28");
  const [mucosa, setMucosa] = useState("Rose Pink (Normal)");
  const [crt, setCrt] = useState("< 2 Detik (Normal)");
  const [dehydration, setDehydration] = useState("< 5% (Tidak Dehidrasi)");
  const [complaint, setComplaint] = useState(
    "Gatal pada area daun telinga kanan sejak 3 hari, sering menggelengkan kepala."
  );
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => {
      router.push("/paramedis/triage");
    }, 1500);
  };

  return (
    <AppLayout
      title="Pemeriksaan Awal Triage"
      role="paramedis"
      roleName="Paramedis Veteriner"
      userName="Siti Rahmawati, A.Md.Vet."
      userInitial="SR"
      active="triage"
    >
      <div className="mb-4">
        <Link href="/paramedis/triage" className="text-xs text-[#236b63] font-bold inline-flex items-center gap-1">
          <Icon name="arrow-left" size={13} /> Kembali ke Antrean Triage
        </Link>
      </div>

      <div className="page-header">
        <div>
          <span className="eyebrow">FORMULIR TRIAGE AWAL • ANTREAN A-003</span>
          <h1>Pemeriksaan Tanda Vital Pasien: Milo</h1>
          <p>
            Kucing Persia Jantan (2 Th) • Pemilik: <b>Anisa Putri</b> • Dokter Tujuan: <b>drh. Andi Pratama</b>
          </p>
        </div>
        <div className="page-actions">
          <Badge tone="yellow">Menunggu Triage</Badge>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-[#e1eee7] text-[#174f49] text-xs flex items-start gap-2.5 mb-5 border border-[#c3ded2]">
        <Icon name="shield" size={18} className="text-[#236b63] flex-none mt-0.5" />
        <p>
          <b>Batasan Kewenangan Paramedis:</b> Formulir ini ditujukan khusus untuk pencatatan tanda vital obyektif, berat badan, dan pengamatan kondisi fisik awal. Penetapan diagnosis, bedah, dan resep obat dilakukan oleh Dokter Hewan.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card p-6 space-y-5">
        <h2 className="text-base font-bold text-[#174f49]">1. Pengukuran Tanda-Tanda Vital</h2>

        <div className="field-grid">
          <div className="field">
            <label>Berat Badan (kg) *</label>
            <input
              type="number"
              step="0.05"
              className="control"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              required
            />
            <small className="text-[#758783] text-[11px]">Timbangan digital meja triage</small>
          </div>

          <div className="field">
            <label>Suhu Tubuh Rektal (°C) *</label>
            <input
              type="number"
              step="0.1"
              className="control"
              value={temp}
              onChange={(e) => setTemp(e.target.value)}
              required
            />
            <small className="text-[#236b63] text-[11px] font-semibold">Normal kucing: 38.0 - 39.2 °C</small>
          </div>

          <div className="field">
            <label>Denyut Jantung / Nadi (bpm)</label>
            <input
              type="number"
              className="control"
              value={heartRate}
              onChange={(e) => setHeartRate(e.target.value)}
            />
          </div>

          <div className="field">
            <label>Laju Pernapasan (/menit)</label>
            <input
              type="number"
              className="control"
              value={respRate}
              onChange={(e) => setRespRate(e.target.value)}
            />
          </div>
        </div>

        <h2 className="text-base font-bold text-[#174f49] pt-2 border-t border-[#f0f2ee]">
          2. Pengamatan Fisik Awal &amp; Hidrasi
        </h2>

        <div className="field-grid">
          <div className="field">
            <label>Warna Membran Mukosa (Gusi)</label>
            <select className="control" value={mucosa} onChange={(e) => setMucosa(e.target.value)}>
              <option>Rose Pink (Normal)</option>
              <option>Pucat / Anemis</option>
              <option>Sianosis (Kebiruan)</option>
              <option>Ikterik (Kekuningan)</option>
            </select>
          </div>

          <div className="field">
            <label>Capillary Refill Time (CRT)</label>
            <select className="control" value={crt} onChange={(e) => setCrt(e.target.value)}>
              <option>&lt; 2 Detik (Normal)</option>
              <option>&gt; 2 Detik (Sirkulasi Lambat)</option>
            </select>
          </div>

          <div className="field">
            <label>Turgor Kulit (Status Dehidrasi)</label>
            <select className="control" value={dehydration} onChange={(e) => setDehydration(e.target.value)}>
              <option>&lt; 5% (Tidak Dehidrasi)</option>
              <option>5 - 7% (Dehidrasi Ringan)</option>
              <option>&gt; 8% (Dehidrasi Berat)</option>
            </select>
          </div>
        </div>

        <div className="field pt-2">
          <label>Keluhan Awal yang Disampaikan Pemilik</label>
          <textarea
            className="control textarea"
            rows={3}
            value={complaint}
            onChange={(e) => setComplaint(e.target.value)}
          />
        </div>

        {saved && (
          <div className="p-3 bg-[#e1eee7] text-[#236b63] rounded-lg text-xs font-bold text-center">
            ✓ Tanda vital berhasil disimpan! Pasien dialihkan ke Antrean Dokter Hewan.
          </div>
        )}

        <div className="flex justify-end gap-3 pt-4 border-t border-[#f0f2ee]">
          <Link href="/paramedis/triage" className="btn btn-secondary">
            Batal
          </Link>
          <button type="submit" className="btn btn-primary">
            <Icon name="check" size={15} /> Simpan &amp; Teruskan ke Dokter Hewan
          </button>
        </div>
      </form>
    </AppLayout>
  );
}

