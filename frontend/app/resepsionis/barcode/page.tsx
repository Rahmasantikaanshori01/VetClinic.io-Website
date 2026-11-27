"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function ResepsionisBarcodePage() {
  const [size, setSize] = useState("50 × 25 mm");
  const [patientName, setPatientName] = useState("Milo");
  const [patientId, setPatientId] = useState("VC-0001");
  const [owner, setOwner] = useState("Anisa Putri");
  const [printed, setPrinted] = useState(false);

  const handlePrint = () => {
    setPrinted(true);
    window.print();
    setTimeout(() => setPrinted(false), 3000);
  };

  return (
    <AppLayout
      title="Cetak Barcode Kalung"
      role="resepsionis"
      roleName="Front Desk / Resepsionis"
      userName="Siti Nurhaliza"
      userInitial="SN"
      active="barcode"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">IDENTITAS PASIEN</span>
          <h1>Cetak Barcode &amp; Label Kalung Pasien</h1>
          <p>Sesuaikan ukuran label termal dan cetak stiker identitas kalung hewan.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Settings Form */}
        <div className="card p-6 lg:col-span-5 space-y-4">
          <h2 className="text-base font-bold text-[#174f49] border-b border-[#f0f2ee] pb-3">
            Parameter Label Thermal Zebra
          </h2>

          <div className="field">
            <label>Nama Pasien Hewan</label>
            <input
              type="text"
              className="control"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
            />
          </div>

          <div className="field">
            <label>ID Pasien / Barcode</label>
            <input
              type="text"
              className="control"
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
            />
          </div>

          <div className="field">
            <label>Nama Pemilik</label>
            <input
              type="text"
              className="control"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
            />
          </div>

          <div className="field">
            <label>Ukuran Label Thermal</label>
            <select className="control" value={size} onChange={(e) => setSize(e.target.value)}>
              <option>50 × 25 mm (Standar Kalung)</option>
              <option>60 × 30 mm (Kalung Anjing Sedang)</option>
              <option>80 × 40 mm (Label Kandang / Box)</option>
            </select>
          </div>

          {printed && (
            <div className="p-3 bg-[#e1eee7] text-[#236b63] text-xs font-bold rounded-lg text-center">
              ✓ Perintah cetak dikirim ke printer Zebra!
            </div>
          )}

          <button type="button" className="btn btn-primary full justify-center" onClick={handlePrint}>
            <Icon name="printer" size={15} /> Cetak Stiker Kalung
          </button>
        </div>

        {/* Live Thermal Label Preview */}
        <div className="card p-6 lg:col-span-7 flex flex-col items-center justify-center bg-[#f9faf9]">
          <span className="text-xs font-bold text-[#758783] uppercase tracking-wider mb-4">
            Preview Label Thermal ({size})
          </span>

          {/* Realistic Thermal Label Sticker */}
          <div
            className="bg-white border-2 border-dashed border-[#858c88] rounded-xl p-5 shadow-sm text-center"
            style={{ width: "320px", minHeight: "160px" }}
          >
            <div className="flex items-center justify-between border-b border-black pb-2 mb-2">
              <span className="font-extrabold text-sm tracking-tight">VetClinic.io</span>
              <span className="text-[10px] font-mono font-bold">CABANG DAGO</span>
            </div>

            <div className="my-2">
              <h3 className="text-2xl font-black text-black leading-tight tracking-tight uppercase">
                {patientName}
              </h3>
              <p className="text-xs font-bold text-gray-800">Pemilik: {owner}</p>
            </div>

            {/* Mock Barcode Graphic */}
            <div className="my-3 flex flex-col items-center">
              <div className="flex items-end justify-center gap-0.5 h-10 w-48">
                {[2, 4, 1, 3, 2, 5, 1, 4, 2, 3, 5, 2, 1, 4, 3, 2, 4, 1, 5, 2, 3, 1, 4, 2, 5, 1, 3].map(
                  (w, i) => (
                    <div
                      key={i}
                      className="bg-black"
                      style={{ width: `${w}px`, height: "100%" }}
                    ></div>
                  )
                )}
              </div>
              <span className="font-mono text-xs font-bold tracking-widest mt-1">{patientId}</span>
            </div>

            <p className="text-[9px] text-gray-500 font-mono">SCAN TO ACCESS PATIENT MEDICAL RECORD</p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

