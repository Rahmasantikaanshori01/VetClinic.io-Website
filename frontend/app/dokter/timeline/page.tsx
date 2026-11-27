"use client";

import React from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const timelineEvents = [
  {
    date: "18 Juni 2025",
    title: "Pemeriksaan Infeksi Telinga (Otitis)",
    badge: "Klinis",
    tone: "lavender",
    desc: "Milo terdiagnosis tungau telinga (Otodectes). Diberikan ear flushing dan resep tetes Ivermectin 7 hari.",
    doc: "Dr. Andi Pratama",
  },
  {
    date: "14 Maret 2025",
    title: "Vaksinasi Tricat Booster Tahunan",
    badge: "Preventif",
    tone: "sage",
    desc: "Vaksinasi rutin feline panleukopenia, calicivirus, herpesvirus. BB 5.0 kg, kondisi prima.",
    doc: "Dr. Andi Pratama",
  },
  {
    date: "10 November 2024",
    title: "Pembersihan Karang Gigi & Scaling",
    badge: "Dental",
    tone: "yellow",
    desc: "Pembersihan kalkulus supragingiva dengan ultrasonic scaler. Tidak ada indikasi pencabutan gigi.",
    doc: "drh. Maya Kusuma",
  },
  {
    date: "05 Juli 2024",
    title: "Registrasi Pasien Baru & Microchip",
    badge: "Registrasi",
    tone: "peach",
    desc: "Pemasangan chip identitas ISO 11784 pada area interskapular. Pasien resmi terdaftar.",
    doc: "Dr. Andi Pratama",
  },
];

export default function DokterTimelinePage() {
  return (
    <AppLayout
      title="Timeline Kesehatan"
      role="dokter"
      roleName="Dokter Hewan"
      userName="Dr. Andi Pratama"
      userInitial="AP"
      active="timeline"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">HISTORI REKAM MEDIS LONGITUDINAL</span>
          <h1>Timeline Kesehatan: Milo (P0012)</h1>
          <p>Kronologi medis lengkap dari pendaftaran, vaksinasi, hingga riwayat penyakit.</p>
        </div>
      </div>

      <div className="card p-6">
        <div className="relative border-l-2 border-[#236b63]/30 ml-4 space-y-6 pb-2">
          {timelineEvents.map((ev, idx) => (
            <div key={idx} className="relative pl-6">
              {/* Dot */}
              <span className="absolute -left-2 top-1 w-4 h-4 rounded-full bg-[#236b63] border-2 border-white"></span>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-[#758783]">{ev.date}</span>
                <Badge tone={ev.tone}>{ev.badge}</Badge>
              </div>
              <h2 className="text-sm font-bold text-[#174f49]">{ev.title}</h2>
              <p className="text-xs text-[#51635d] my-1">{ev.desc}</p>
              <small className="text-[11px] text-[#758783]">Dokter Pemeriksa: {ev.doc}</small>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}

