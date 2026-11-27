"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function ApotekerHandoverPage() {
  const router = useRouter();
  const [c1, setC1] = useState(true);
  const [c2, setC2] = useState(true);
  const [c3, setC3] = useState(true);
  const [done, setDone] = useState(false);

  const handleFinish = () => {
    setDone(true);
    setTimeout(() => {
      router.push("/apoteker/dashboard");
    }, 1500);
  };

  return (
    <AppLayout
      title="Penyerahan Obat"
      role="apoteker"
      roleName="Apoteker Penanggung Jawab"
      userName="apt. Farhan Pratama, S.Farm."
      userInitial="FP"
      active="dispensing"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">SERAH TERIMA &amp; EDUKASI PASIEN</span>
          <h1>Penyerahan Obat (Handover): Milo</h1>
          <p>
            Pemilik: <b>Anisa Putri</b> • Resep: <b>RX-2025-089</b>
          </p>
        </div>
        <div className="page-actions">
          <Badge tone="sage">Siap Diserahkan</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-6 lg:col-span-2 space-y-5">
          <h2 className="text-base font-bold text-[#174f49] border-b border-[#f0f2ee] pb-3">
            Checklist Konseling Informasi Obat (KIO)
          </h2>

          <div className="space-y-3 text-xs">
            <label className="flex items-start gap-2.5 p-3 rounded-xl border border-[#e5ebe7] bg-[#f7f9f8] cursor-pointer">
              <input
                type="checkbox"
                checked={c1}
                onChange={() => setC1(!c1)}
                className="mt-0.5 accent-[#236b63]"
              />
              <span>
                Pemilik telah dijelaskan cara meneteskan Ivermectin ke telinga kanan (2 tetes, 2x sehari) dan memijat pangkal telinga perlahan.
              </span>
            </label>

            <label className="flex items-start gap-2.5 p-3 rounded-xl border border-[#e5ebe7] bg-[#f7f9f8] cursor-pointer">
              <input
                type="checkbox"
                checked={c2}
                onChange={() => setC2(!c2)}
                className="mt-0.5 accent-[#236b63]"
              />
              <span>
                Pemilik memahami antibiotik Amoxicillin harus dihabiskan selama 5 hari berturut-turut untuk mencegah resistensi bakteri.
              </span>
            </label>

            <label className="flex items-start gap-2.5 p-3 rounded-xl border border-[#e5ebe7] bg-[#f7f9f8] cursor-pointer">
              <input
                type="checkbox"
                checked={c3}
                onChange={() => setC3(!c3)}
                className="mt-0.5 accent-[#236b63]"
              />
              <span>
                Instruksi penyimpanan: Simpan di tempat sejuk di bawah 25 °C dan jauh dari jangkauan anak-anak.
              </span>
            </label>
          </div>

          {done ? (
            <div className="p-4 bg-[#e1eee7] text-[#236b63] rounded-xl font-bold text-center text-xs">
              ✓ Obat Berhasil Diserahkan! Resep Selesai dan dialihkan ke Kasir untuk pembayaran.
            </div>
          ) : (
            <div className="flex justify-end gap-3 pt-3 border-t border-[#f0f2ee]">
              <Link href="/apoteker/prescriptions" className="btn btn-secondary">
                Batal
              </Link>
              <button type="button" className="btn btn-primary" onClick={handleFinish}>
                <Icon name="check" size={15} /> Konfirmasi Penyerahan Obat Selesai
              </button>
            </div>
          )}
        </div>

        {/* Ringkasan */}
        <div className="card p-5 space-y-3 text-xs">
          <h3 className="font-bold text-[#174f49] border-b border-[#f0f2ee] pb-2">Ringkasan Obat</h3>
          <div className="p-2.5 bg-[#f7f9f8] rounded-lg">
            <p className="font-bold text-[#174f49]">Ivermectin Ear Drop 10ml</p>
            <p className="text-[#758783]">1 Botol • Batch: IVM-2024-B12</p>
          </div>
          <div className="p-2.5 bg-[#f7f9f8] rounded-lg">
            <p className="font-bold text-[#174f49]">Amoxicillin Drop 15ml</p>
            <p className="text-[#758783]">1 Botol • Batch: AMX-2025-004</p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

