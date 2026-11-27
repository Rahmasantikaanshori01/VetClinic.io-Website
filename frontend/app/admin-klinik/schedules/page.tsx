"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

const schedules = [
  { doctor: "drh. Andi Pratama, M.Si.", shifts: { Senin: "08:00 - 15:00", Selasa: "08:00 - 15:00", Rabu: "08:00 - 15:00", Kamis: "08:00 - 15:00", Jumat: "08:00 - 15:00", Sabtu: "Libur", Minggu: "Libur" } },
  { doctor: "drh. Maya Kusuma", shifts: { Senin: "Libur", Selasa: "Libur", Rabu: "13:00 - 20:00", Kamis: "13:00 - 20:00", Jumat: "13:00 - 20:00", Sabtu: "09:00 - 17:00", Minggu: "09:00 - 17:00" } },
  { doctor: "drh. Faisal Akbar", shifts: { Senin: "15:00 - 21:00", Selasa: "15:00 - 21:00", Rabu: "Libur", Kamis: "Libur", Jumat: "15:00 - 21:00", Sabtu: "Libur", Minggu: "10:00 - 18:00" } },
];

export default function AdminKlinikSchedulesPage() {
  const [openHours, setOpenHours] = useState({ open: "08:00", close: "21:00" });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout
      title="Jadwal Operasional"
      role="admin-klinik"
      roleName="Admin Klinik"
      userName="drh. Hendra Wijaya"
      userInitial="HW"
      active="schedules"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">OPERASIONAL KLINIK</span>
          <h1>Jadwal Jam Kerja &amp; Praktik Dokter</h1>
          <p>Atur jam operasional klinik mingguan dan rotasi shift dokter hewan.</p>
        </div>
        <div className="page-actions">
          {saved && (
            <span className="text-xs text-[#236b63] font-bold py-1 px-3 bg-[#e1eee7] rounded-lg">
              ✓ Jadwal disimpan!
            </span>
          )}
          <button type="button" className="btn btn-primary" onClick={handleSave}>
            <Icon name="check" size={15} /> Simpan Jadwal
          </button>
        </div>
      </div>

      <div className="card p-5 mb-5">
        <h2 className="text-base font-bold text-[#174f49] mb-3">Jam Operasional Klinik Umum</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block text-[#758783] mb-1 font-semibold">Jam Buka Pagi</label>
            <input
              type="time"
              className="control"
              value={openHours.open}
              onChange={(e) => setOpenHours({ ...openHours, open: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-[#758783] mb-1 font-semibold">Jam Tutup Malam</label>
            <input
              type="time"
              className="control"
              value={openHours.close}
              onChange={(e) => setOpenHours({ ...openHours, close: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-[#758783] mb-1 font-semibold">Layanan Darurat (UGD)</label>
            <span className="control bg-[#f7f9f8] text-[#236b63] font-bold flex items-center">
              24 Jam On-Call
            </span>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <h2>Tabel Shift Mingguan Dokter</h2>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Dokter Hewan</th>
                {days.map((d) => (
                  <th key={d}>{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {schedules.map((s, idx) => (
                <tr key={idx}>
                  <td>
                    <b>{s.doctor}</b>
                  </td>
                  {days.map((d) => {
                    const shift = (s.shifts as Record<string, string>)[d];
                    const isOff = shift === "Libur";
                    return (
                      <td key={d}>
                        <Badge tone={isOff ? "gray" : "sage"}>{shift}</Badge>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}

