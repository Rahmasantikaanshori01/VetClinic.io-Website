"use client";

import React, { useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

const hotspots = [
  { id: 1, name: "Telinga Kanan", left: "36%", top: "18%", note: "Eritema (+), eksudat gelap berbau asam, infeksi kutu telinga (Otodectes)" },
  { id: 2, name: "Telinga Kiri", left: "48%", top: "18%", note: "Kondisi normal, serumen minimal, tidak ada tanda radang" },
  { id: 3, name: "Mata & Hidung", left: "42%", top: "32%", note: "Konjungtiva merah muda cerah, pupil isokor, hidung lembap normal" },
  { id: 4, name: "Mulut & Gigi", left: "42%", top: "46%", note: "Gingivitis ringan pada geraham atas kanan, karang gigi grade 1" },
  { id: 5, name: "Leher & Dada", left: "42%", top: "62%", note: "Auskultasi paru vesikuler bersih, pulsus kuat dan reguler" },
  { id: 6, name: "Perut (Abdomen)", left: "56%", top: "68%", note: "Palpasi supel, tidak teraba massa atau pembesaran organ abnormal" },
  { id: 7, name: "Punggung & Tulang Belakang", left: "65%", top: "58%", note: "Palpasi vertebra tanpa reaksi nyeri, refleks fleksor normal" },
  { id: 8, name: "Kaki Depan", left: "35%", top: "82%", note: "Kuku terawat, bantalan telapak (paw pads) elastis tanpa fisura" },
  { id: 9, name: "Kaki Belakang", left: "62%", top: "82%", note: "Rentang gerak sendi panggul dan lutut penuh (full ROM)" },
];

export default function DokterAnatomyPage() {
  const [selectedHotspot, setSelectedHotspot] = useState(hotspots[0]);
  const [species, setSpecies] = useState("Kucing (Feline)");

  return (
    <AppLayout
      title="Peta Anatomi Hewan"
      role="dokter"
      roleName="Dokter Hewan"
      userName="Dr. Andi Pratama"
      userInitial="AP"
      active="anatomy"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">OBSERVASI KLINIS SPASIAL</span>
          <h1>Peta Anatomi &amp; Pemetaan Lesi Hewan</h1>
          <p>Pilih titik anatomi tubuh hewan untuk mencatat temuan fisik spesifik. Peta tidak menghasilkan diagnosis otomatis.</p>
        </div>
        <div className="page-actions">
          <select
            className="control w-auto"
            value={species}
            onChange={(e) => setSpecies(e.target.value)}
          >
            <option>Kucing (Feline)</option>
            <option>Anjing (Canine)</option>
          </select>
          <Link href="/dokter/records/exam" className="btn btn-primary">
            <Icon name="plus" size={15} /> Teruskan ke Pemeriksaan
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Interactive Canvas Area */}
        <div className="card lg:col-span-2 text-center p-6">
          <div className="flex justify-between items-center mb-4">
            <div className="segmented">
              <button type="button" className="active">
                Tampak Depan
              </button>
              <button type="button">Tampak Samping</button>
              <button type="button">Tampak Belakang</button>
            </div>
            <span className="text-xs text-[#758783]">Spesies: {species}</span>
          </div>

          {/* Stylized Interactive Anatomical Map with Hotspots */}
          <div className="cat-map relative my-4">
            <svg
              width="240"
              height="200"
              viewBox="0 0 200 160"
              fill="none"
              className="opacity-35 mx-auto"
            >
              <path
                d="M70 20 C60 10, 40 20, 45 45 C45 60, 60 70, 75 75 C60 85, 55 110, 60 135 L60 150 L75 150 L78 120 L115 120 L118 150 L135 150 L130 110 C145 105, 155 80, 150 60 C145 40, 125 55, 115 65 C105 55, 85 45, 70 20 Z"
                fill="#236b63"
              />
              <circle cx="58" cy="35" r="8" fill="#174f49" />
              <circle cx="82" cy="35" r="8" fill="#174f49" />
            </svg>

            {hotspots.map((h) => {
              const isSelected = selectedHotspot.id === h.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  className={`hotspot ${isSelected ? "active" : ""}`}
                  style={{ left: h.left, top: h.top, position: "absolute" }}
                  title={h.name}
                  onClick={() => setSelectedHotspot(h)}
                >
                  <span>{h.id}</span>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#758783] mt-2">
            Klik salah satu titik bernomor di atas untuk mencatat observasi klinis pada area tubuh tersebut.
          </p>
        </div>

        {/* Selected Region Details Panel */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded-full bg-[#236b63] text-white text-xs font-bold grid place-items-center">
              {selectedHotspot.id}
            </span>
            <h2 className="text-base font-bold text-[#174f49]">{selectedHotspot.name}</h2>
          </div>

          <div className="field mb-3">
            <label className="text-xs font-semibold text-[#758783]">Catatan Temuan Klinis</label>
            <textarea
              className="control textarea text-xs"
              rows={4}
              value={selectedHotspot.note}
              onChange={(e) =>
                setSelectedHotspot({ ...selectedHotspot, note: e.target.value })
              }
            />
          </div>

          <div className="space-y-2 text-xs">
            <div className="p-2.5 rounded-lg bg-[#f7f9f8] border border-[#e5ebe7]">
              <span className="text-[#758783] block">Status Area:</span>
              <b className={selectedHotspot.id === 1 ? "text-[#d9534f]" : "text-[#236b63]"}>
                {selectedHotspot.id === 1 ? "Lesi Terdeteksi (Perlu Tindakan)" : "Dalam Batas Normal"}
              </b>
            </div>
            <button
              type="button"
              className="btn btn-secondary full justify-center text-xs"
              onClick={() => alert(`Observasi pada ${selectedHotspot.name} tersimpan!`)}
            >
              Simpan Catatan Titik
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

