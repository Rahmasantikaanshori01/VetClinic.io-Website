"use client";

import React from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const doctors = [
  {
    name: "drh. Andi Pratama, M.Si.",
    siph: "SIPH: 503/012/VET/2021",
    specialty: "Penyakit Dalam & Bedah Kecil",
    patientsToday: 8,
    status: "Praktik Aktif",
  },
  {
    name: "drh. Maya Kusuma",
    siph: "SIPH: 503/089/VET/2023",
    specialty: "Dermatologi & Gigi Hewan",
    patientsToday: 5,
    status: "Standby",
  },
  {
    name: "drh. Faisal Akbar",
    siph: "SIPH: 503/114/VET/2024",
    specialty: "Kedaruratan & Bedah Umum",
    patientsToday: 0,
    status: "Libur",
  },
];

export default function AdminKlinikDoctorsPage() {
  return (
    <AppLayout
      title="Data Dokter"
      role="admin-klinik"
      roleName="Admin Klinik"
      userName="drh. Hendra Wijaya"
      userInitial="HW"
      active="doctors"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">TENAGA MEDIS</span>
          <h1>Data Dokter Hewan Praktik</h1>
          <p>Daftar dokter hewan berizin praktik (SIPH) yang bertugas di klinik ini.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {doctors.map((doc, idx) => (
          <div key={idx} className="card p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="avatar-chip" style={{ width: "42px", height: "42px", fontSize: "16px" }}>
                {doc.name.substring(5, 7)}
              </div>
              <Badge tone={doc.status === "Praktik Aktif" ? "sage" : doc.status === "Standby" ? "peach" : "gray"}>
                {doc.status}
              </Badge>
            </div>
            <h2 className="text-base font-bold text-[#174f49] mb-1">{doc.name}</h2>
            <p className="text-xs text-[#236b63] font-semibold mb-2">{doc.siph}</p>
            <p className="text-xs text-[#758783] mb-4">Spesialisasi: {doc.specialty}</p>
            <div className="pt-3 border-t border-[#f0f2ee] flex items-center justify-between text-xs">
              <span className="text-[#758783]">Pasien hari ini:</span>
              <strong className="text-[#174f49] font-bold">{doc.patientsToday} Pasien</strong>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}

