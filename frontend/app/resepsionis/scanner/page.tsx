"use client";

import React, { useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function ResepsionisScannerPage() {
  const [scanning, setScanning] = useState(false);
  const [scannedPet, setScannedPet] = useState<{
    id: string;
    name: string;
    owner: string;
    breed: string;
    schedule: string;
    service: string;
  } | null>({
    id: "VC-0001",
    name: "Milo",
    owner: "Anisa Putri (0812-3456-7890)",
    breed: "Kucing Persia (Jantan, 2 Th)",
    schedule: "Hari Ini, 08:30 WIB",
    service: "Pemeriksaan Telinga",
  });
  const [checkedIn, setCheckedIn] = useState(false);

  const handleSimulateScan = () => {
    setScanning(true);
    setCheckedIn(false);
    setTimeout(() => {
      setScanning(false);
      setScannedPet({
        id: "VC-0004",
        name: "Coco",
        owner: "Budi Santoso (0813-8899-0011)",
        breed: "Golden Retriever (Betina, 3 Th)",
        schedule: "Hari Ini, 09:30 WIB",
        service: "Vaksinasi Rabies",
      });
    }, 1200);
  };

  const handleConfirmCheckin = () => {
    setCheckedIn(true);
  };

  return (
    <AppLayout
      title="QR Scanner Kedatangan"
      role="resepsionis"
      roleName="Front Desk / Resepsionis"
      userName="Siti Nurhaliza"
      userInitial="SN"
      active="scanner"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">CHECK-IN KEDATANGAN CEPAT</span>
          <h1>QR Scanner Kedatangan Pasien</h1>
          <p>Pindai kode QR kalung pasien atau QR tiket reservasi mobile pemilik untuk check-in instan.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Scanner Viewfinder Box */}
        <div className="card p-6 lg:col-span-7 space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#236b63] uppercase tracking-wide">
              Viewfinder Kamera Resepsionis
            </span>
            <span className="text-xs text-[#236b63] bg-[#e1eee7] px-2.5 py-1 rounded-full font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#62d0a8] animate-pulse"></span> Kamera Aktif
            </span>
          </div>

          {/* Camera Viewport Simulation */}
          <div className="relative w-full aspect-video bg-[#0f1716] rounded-2xl overflow-hidden flex flex-col items-center justify-center p-6 border-2 border-[#236b63]/40 shadow-inner">
            <div className="relative w-48 h-48 border-2 border-dashed border-[#62d0a8]/60 rounded-2xl flex flex-col items-center justify-center">
              <span className="absolute -top-1 -left-1 w-5 h-5 border-t-4 border-l-4 border-[#62d0a8] rounded-tl-lg"></span>
              <span className="absolute -top-1 -right-1 w-5 h-5 border-t-4 border-r-4 border-[#62d0a8] rounded-tr-lg"></span>
              <span className="absolute -bottom-1 -left-1 w-5 h-5 border-b-4 border-l-4 border-[#62d0a8] rounded-bl-lg"></span>
              <span className="absolute -bottom-1 -right-1 w-5 h-5 border-b-4 border-r-4 border-[#62d0a8] rounded-br-lg"></span>

              <div className="text-white/20 text-6xl font-mono select-none">▦</div>

              {scanning && (
                <div className="absolute inset-x-2 h-1 bg-[#62d0a8] shadow-[0_0_12px_#62d0a8] animate-bounce"></div>
              )}
            </div>

            <p className="text-[11px] text-[#a0aba5] mt-4 text-center">
              Arahkan QR kalung atau layar ponsel pemilik hewan ke dalam kotak scanner.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              className="btn btn-primary full justify-center"
              onClick={handleSimulateScan}
              disabled={scanning}
            >
              <Icon name="scan" size={15} />
              <span>{scanning ? "Memindai QR..." : "Simulasikan Pindai QR Kedatangan"}</span>
            </button>
          </div>
        </div>

        {/* Scan Result Panel */}
        <div className="card p-6 lg:col-span-5 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="border-b border-[#f0f2ee] pb-3 flex items-center justify-between">
              <h2 className="font-bold text-[#174f49] text-base">Hasil Pemindaian Pasien</h2>
              <Badge tone={scannedPet ? "sage" : "peach"}>
                {scannedPet ? "Terverifikasi" : "Menunggu Pindai"}
              </Badge>
            </div>

            {scannedPet && (
              <div className="space-y-3 text-xs">
                <div className="flex items-center gap-3 p-3.5 bg-[#f7f9f8] rounded-xl border border-[#e5ebe7]">
                  <div className="avatar-chip font-bold text-base" style={{ width: "44px", height: "44px" }}>
                    {scannedPet.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#174f49]">{scannedPet.name}</h3>
                    <p className="text-[#236b63] font-semibold">{scannedPet.id} • {scannedPet.breed}</p>
                    <p className="text-[#758783] mt-0.5">Pemilik: {scannedPet.owner}</p>
                  </div>
                </div>

                <div className="p-3 bg-[#f7f9f8] rounded-xl border border-[#e5ebe7] space-y-1">
                  <p>
                    <span className="text-[#758783]">Layanan Tujuan:</span> <b>{scannedPet.service}</b>
                  </p>
                  <p>
                    <span className="text-[#758783]">Jadwal Kunjungan:</span> <b>{scannedPet.schedule}</b>
                  </p>
                </div>
              </div>
            )}
          </div>

          {checkedIn ? (
            <div className="p-4 bg-[#e1eee7] text-[#236b63] rounded-xl text-center font-bold text-xs">
              ✓ Pasien Berhasil Check-In! Dialihkan ke Antrean Triage Paramedis.
            </div>
          ) : (
            <div className="space-y-2">
              <button
                type="button"
                className="btn btn-primary full justify-center"
                onClick={handleConfirmCheckin}
                disabled={!scannedPet}
              >
                <Icon name="check" size={15} />
                <span>Konfirmasi Kedatangan Pasien</span>
              </button>
              <Link
                href="/resepsionis/barcode"
                className="btn btn-secondary full justify-center text-xs"
              >
                <Icon name="barcode" size={14} />
                <span>Cetak Barcode Kalung Pasien Ini</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

