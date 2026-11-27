"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function DokterExamPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [complaint, setComplaint] = useState(
    "Gatal pada area telinga kanan sejak tiga hari terakhir, sering menggelengkan kepala dan menggaruk daun telinga."
  );
  const [weight, setWeight] = useState("5.2");
  const [temp, setTemp] = useState("38.4");
  const [heartRate, setHeartRate] = useState("132");
  const [respRate, setRespRate] = useState("28");
  const [condition, setCondition] = useState("Baik & Aktif");

  const [diagnosis, setDiagnosis] = useState("Otitis Externa (Parasitic / Otodectes cynotis)");
  const [diffDiagnosis, setDiffDiagnosis] = useState("Dermatitis Alergi Makanan, Infeksi Sekunder Bakteri");
  const [notes, setNotes] = useState(
    "Eritema pada liang telinga kanan, eksudat coklat kehitaman menyerupai bubuk kopi. Membran timpani intak."
  );

  const [actions, setActions] = useState("Pembersihan liang telinga (Ear Flushing) & Swab Sitologi");
  const [medicines, setMedicines] = useState([
    { name: "Ivermectin Ear Drop 10ml", dose: "2 tetes telinga kanan", freq: "2x sehari", duration: "7 hari" },
    { name: "Amoxicillin Drop 15ml", dose: "0.5 ml oral", freq: "2x sehari sesudah makan", duration: "5 hari" },
  ]);

  const [finalized, setFinalized] = useState(false);

  const handleFinish = () => {
    setFinalized(true);
    setTimeout(() => {
      router.push("/dokter/dashboard");
    }, 2000);
  };

  return (
    <AppLayout
      title="Pemeriksaan Baru"
      role="dokter"
      roleName="Dokter Hewan"
      userName="Dr. Andi Pratama"
      userInitial="AP"
      active="exam"
    >
      <div className="mb-4">
        <Link href="/dokter/dashboard" className="text-xs text-[#236b63] font-bold inline-flex items-center gap-1">
          <Icon name="arrow-left" size={13} /> Kembali ke Dashboard
        </Link>
      </div>

      <div className="page-header">
        <div>
          <span className="eyebrow">REKAM MEDIS ELEKTRONIK • RM-2025-1018</span>
          <h1>Pemeriksaan Klinis Pasien</h1>
          <p>
            Pasien: <b>Milo</b> (P0012) • Kucing Persia Jantan • Pemilik: <b>Anisa Putri</b>
          </p>
        </div>
        <div className="page-actions">
          <Badge value={finalized ? "Final & Selesai" : "Draft Pemeriksaan"} tone={finalized ? "sage" : "peach"} />
          <Link href="/dokter/anatomy" className="btn btn-soft">
            <Icon name="scan" size={14} /> Peta Anatomi
          </Link>
        </div>
      </div>

      {/* 4-Step Stepper Component */}
      <div className="stepper mb-5 flex gap-2">
        {[
          { num: 1, label: "1. Keluhan & Tanda Vital" },
          { num: 2, label: "2. Diagnosis Klinis" },
          { num: 3, label: "3. Tindakan & Resep Obat" },
          { num: 4, label: "4. Tinjau & Finalisasi" },
        ].map((s) => (
          <button
            key={s.num}
            type="button"
            className={`step-item ${currentStep === s.num ? "active" : ""}`}
            onClick={() => setCurrentStep(s.num)}
          >
            <span className="step-number">{s.num}</span>
            <span>{s.label}</span>
          </button>
        ))}
      </div>

      {/* Stepper Content */}
      <div className="card p-6">
        {currentStep === 1 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-base font-bold text-[#174f49]">Keluhan Utama &amp; Pengukuran Vital</h2>
              <p className="text-xs text-[#758783]">Catat keluhan yang dilaporkan pemilik dan hasil pengukuran fisik langsung.</p>
            </div>
            <div className="field">
              <label>Keluhan Utama yang Disampaikan Pemilik *</label>
              <textarea
                className="control textarea"
                rows={3}
                value={complaint}
                onChange={(e) => setComplaint(e.target.value)}
              />
            </div>
            <div className="field-grid">
              <div className="field">
                <label>Kondisi Umum Pasien</label>
                <select className="control" value={condition} onChange={(e) => setCondition(e.target.value)}>
                  <option>Baik &amp; Aktif</option>
                  <option>Sedang / Agak Lesu</option>
                  <option>Lemah / Dehidrasi</option>
                </select>
              </div>
              <div className="field">
                <label>Berat Badan (kg) *</label>
                <input
                  type="number"
                  step="0.1"
                  className="control"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
              </div>
              <div className="field">
                <label>Suhu Tubuh (°C) *</label>
                <input
                  type="number"
                  step="0.1"
                  className="control"
                  value={temp}
                  onChange={(e) => setTemp(e.target.value)}
                />
              </div>
              <div className="field">
                <label>Detak Jantung (bpm)</label>
                <input
                  type="number"
                  className="control"
                  value={heartRate}
                  onChange={(e) => setHeartRate(e.target.value)}
                />
              </div>
              <div className="field">
                <label>Laju Pernapasan (/mnt)</label>
                <input
                  type="number"
                  className="control"
                  value={respRate}
                  onChange={(e) => setRespRate(e.target.value)}
                />
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <button type="button" className="btn btn-primary" onClick={() => setCurrentStep(2)}>
                Lanjut ke Diagnosis →
              </button>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-base font-bold text-[#174f49]">Diagnosis &amp; Temuan Klinis</h2>
              <p className="text-xs text-[#758783]">Tetapkan diagnosis kerja berdasarkan pemeriksaan fisik.</p>
            </div>
            <div className="field">
              <label>Diagnosis Utama *</label>
              <input
                type="text"
                className="control"
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label>Diagnosis Banding (Differensial)</label>
              <input
                type="text"
                className="control"
                value={diffDiagnosis}
                onChange={(e) => setDiffDiagnosis(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Catatan Temuan Fisik &amp; Lesi (Objective Examination)</label>
              <textarea
                className="control textarea"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
            <div className="flex justify-between pt-4">
              <button type="button" className="btn btn-secondary" onClick={() => setCurrentStep(1)}>
                ← Kembali ke Tahap 1
              </button>
              <button type="button" className="btn btn-primary" onClick={() => setCurrentStep(3)}>
                Lanjut ke Tindakan &amp; Resep →
              </button>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-base font-bold text-[#174f49]">Tindakan Medis &amp; E-Resep Farmasi</h2>
              <p className="text-xs text-[#758783]">
                Tindakan yang dikerjakan saat ini dan resep digital yang akan diteruskan ke Apoteker.
              </p>
            </div>
            <div className="field">
              <label>Tindakan Medis / Prosedur yang Dilakukan</label>
              <input
                type="text"
                className="control"
                value={actions}
                onChange={(e) => setActions(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#174f49] mb-2">Resep Digital untuk Farmasi</label>
              <div className="space-y-2">
                {medicines.map((m, idx) => (
                  <div key={idx} className="p-3 bg-[#f7f9f8] rounded-xl border border-[#e5ebe7] text-xs">
                    <div className="flex justify-between items-center mb-1">
                      <b className="text-[#174f49]">{m.name}</b>
                      <span className="text-[#236b63] font-semibold">{m.freq}</span>
                    </div>
                    <p className="text-[#758783]">
                      Dosis: {m.dose} • Durasi: {m.duration}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button type="button" className="btn btn-secondary" onClick={() => setCurrentStep(2)}>
                ← Kembali ke Tahap 2
              </button>
              <button type="button" className="btn btn-primary" onClick={() => setCurrentStep(4)}>
                Lanjut ke Review &amp; Finalisasi →
              </button>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-base font-bold text-[#174f49]">Review Ringkasan Pemeriksaan</h2>
              <p className="text-xs text-[#758783]">
                Pastikan seluruh catatan sudah benar sebelum difinalisasi ke sistem farmasi dan billing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-[#f7f9f8] rounded-xl border border-[#e5ebe7]">
                <h3 className="font-bold text-[#174f49] mb-2">Tanda Vital Pasien</h3>
                <p>
                  <b>Kondisi:</b> {condition}
                </p>
                <p>
                  <b>Berat Badan:</b> {weight} kg
                </p>
                <p>
                  <b>Suhu Tubuh:</b> {temp} °C
                </p>
                <p>
                  <b>Detak Jantung:</b> {heartRate} bpm
                </p>
                <p>
                  <b>Laju Napas:</b> {respRate} /menit
                </p>
              </div>

              <div className="p-4 bg-[#f7f9f8] rounded-xl border border-[#e5ebe7]">
                <h3 className="font-bold text-[#174f49] mb-2">Diagnosis &amp; Tindakan</h3>
                <p>
                  <b>Diagnosis:</b> {diagnosis}
                </p>
                <p>
                  <b>Tindakan:</b> {actions}
                </p>
                <p>
                  <b>Catatan:</b> {notes}
                </p>
              </div>
            </div>

            {finalized ? (
              <div className="p-4 bg-[#e1eee7] text-[#236b63] rounded-xl text-center font-bold text-sm">
                ✓ Pemeriksaan Berhasil Difinalisasi! Resep diteruskan ke Apoteker &amp; Tagihan siap di Kasir.
              </div>
            ) : (
              <div className="flex justify-between pt-4">
                <button type="button" className="btn btn-secondary" onClick={() => setCurrentStep(3)}>
                  ← Ubah Resep
                </button>
                <button type="button" className="btn btn-primary" onClick={handleFinish}>
                  <Icon name="check" size={15} /> Finalisasi Rekam Medis &amp; Kirim ke Farmasi
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </AppLayout>
  );
}

