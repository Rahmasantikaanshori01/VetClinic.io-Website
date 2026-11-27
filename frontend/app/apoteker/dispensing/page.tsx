"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function ApotekerDispensingPage() {
  const router = useRouter();
  const [batch1, setBatch1] = useState("IVM-2024-B12");
  const [exp1, setExp1] = useState("2026-08-30");
  const [batch2, setBatch2] = useState("AMX-2025-004");
  const [exp2, setExp2] = useState("2026-11-15");
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => {
      router.push("/apoteker/handover");
    }, 1500);
  };

  return (
    <AppLayout
      title="Penyiapan Obat"
      role="apoteker"
      roleName="Apoteker Penanggung Jawab"
      userName="apt. Farhan Pratama, S.Farm."
      userInitial="FP"
      active="prescriptions"
    >
      <div className="mb-4">
        <Link href="/apoteker/prescriptions" className="text-xs text-[#236b63] font-bold inline-flex items-center gap-1">
          <Icon name="arrow-left" size={13} /> Kembali ke Resep Digital
        </Link>
      </div>

      <div className="page-header">
        <div>
          <span className="eyebrow">VERIFIKASI FISIK &amp; PERACIKAN</span>
          <h1>Penyiapan Obat (Dispensing): RX-2025-089</h1>
          <p>Pasien: <b>Milo</b> (Kucing Persia) • Pemilik: <b>Anisa Putri</b> • Dokter: <b>drh. Andi Pratama</b></p>
        </div>
        <div className="page-actions">
          <Badge tone="peach">Menunggu Penyiapan</Badge>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Item 1 */}
        <div className="card p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-[#f0f2ee] pb-3">
            <div>
              <h2 className="text-base font-bold text-[#174f49]">Item 1: Ivermectin Ear Drop 10ml</h2>
              <p className="text-xs text-[#758783]">Aturan pakai: 2 tetes telinga kanan 2x sehari (7 hari)</p>
            </div>
            <button
              type="button"
              className="btn btn-secondary sm"
              onClick={() => alert("Etiket Ivermectin Ear Drop berhasil dicetak!")}
            >
              <Icon name="printer" size={14} /> Cetak Etiket
            </button>
          </div>

          <div className="field-grid">
            <div className="field">
              <label>Nomor Batch Fisik</label>
              <input
                type="text"
                className="control font-mono"
                value={batch1}
                onChange={(e) => setBatch1(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label>Tanggal Kedaluwarsa (Exp)</label>
              <input
                type="date"
                className="control"
                value={exp1}
                onChange={(e) => setExp1(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label>Jumlah Fisik Disiapkan</label>
              <input type="number" className="control" defaultValue="1" readOnly />
            </div>
          </div>
        </div>

        {/* Item 2 */}
        <div className="card p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-[#f0f2ee] pb-3">
            <div>
              <h2 className="text-base font-bold text-[#174f49]">Item 2: Amoxicillin Drop 15ml</h2>
              <p className="text-xs text-[#758783]">Aturan pakai: 0.5 ml oral 2x sehari sesudah makan (5 hari)</p>
            </div>
            <button
              type="button"
              className="btn btn-secondary sm"
              onClick={() => alert("Etiket Amoxicillin Drop berhasil dicetak!")}
            >
              <Icon name="printer" size={14} /> Cetak Etiket
            </button>
          </div>

          <div className="field-grid">
            <div className="field">
              <label>Nomor Batch Fisik</label>
              <input
                type="text"
                className="control font-mono"
                value={batch2}
                onChange={(e) => setBatch2(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label>Tanggal Kedaluwarsa (Exp)</label>
              <input
                type="date"
                className="control"
                value={exp2}
                onChange={(e) => setExp2(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label>Jumlah Fisik Disiapkan</label>
              <input type="number" className="control" defaultValue="1" readOnly />
            </div>
          </div>
        </div>

        {saved && (
          <div className="p-4 bg-[#e1eee7] text-[#236b63] rounded-xl font-bold text-center text-sm">
            ✓ Obat Selesai Disiapkan! Status diperbarui ke Siap Diserahkan.
          </div>
        )}

        <div className="flex justify-end gap-3">
          <Link href="/apoteker/prescriptions" className="btn btn-secondary">
            Batal
          </Link>
          <button type="submit" className="btn btn-primary">
            <Icon name="check" size={15} /> Selesai Siapkan &amp; Lanjut Serah Terima
          </button>
        </div>
      </form>
    </AppLayout>
  );
}

