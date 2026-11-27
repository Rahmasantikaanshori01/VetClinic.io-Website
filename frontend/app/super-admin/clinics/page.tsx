"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const initialClinics = [
  {
    id: "REG-KL-2025-081",
    name: "Klinik Hewan Sahabat Satwa",
    doc: "drh. Budi Setiawan",
    city: "Bandung",
    address: "Jl. Riau No. 45, Bandung",
    date: "17 Jun 2025",
    staff: "4 Dokter • 8 Pegawai",
    status: "Menunggu",
  },
  {
    id: "REG-KL-2025-080",
    name: "PetCare Vet Center Kemang",
    doc: "drh. Maya Anggraini",
    city: "Jakarta Selatan",
    address: "Jl. Kemang Raya No. 12",
    date: "16 Jun 2025",
    staff: "6 Dokter • 12 Pegawai",
    status: "Menunggu",
  },
  {
    id: "REG-KL-2025-079",
    name: "Surabaya Animal Health Clinic",
    doc: "drh. Hendra Gunawan",
    city: "Surabaya",
    address: "Jl. Darmo No. 88",
    date: "15 Jun 2025",
    staff: "3 Dokter • 6 Pegawai",
    status: "Menunggu",
  },
  {
    id: "REG-KL-2025-062",
    name: "VetClinic Cabang Dago",
    doc: "drh. Andi Pratama",
    city: "Bandung",
    address: "Jl. Ir. H. Juanda No. 120",
    date: "01 Mei 2025",
    staff: "8 Dokter • 16 Pegawai",
    status: "Aktif",
  },
  {
    id: "REG-KL-2025-055",
    name: "Sentra Fauna Medika",
    doc: "drh. Rina Wulandari",
    city: "Yogyakarta",
    address: "Jl. Kaliurang Km 5",
    date: "12 Apr 2025",
    staff: "5 Dokter • 10 Pegawai",
    status: "Aktif",
  },
  {
    id: "REG-KL-2024-041",
    name: "Pusat Rawat Hewan Sejahtera",
    doc: "drh. Anton Wijaya",
    city: "Semarang",
    address: "Jl. Pandanaran No. 34",
    date: "20 Jan 2025",
    staff: "2 Dokter • 4 Pegawai",
    status: "Nonaktif",
  },
];

export default function SuperAdminClinicsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua Status");
  const [clinics, setClinics] = useState(initialClinics);
  const [modalOpen, setModalOpen] = useState(false);
  const [newClinic, setNewClinic] = useState({ name: "", doc: "", city: "", address: "" });

  const filtered = clinics.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.city.toLowerCase().includes(search.toLowerCase()) ||
      c.doc.toLowerCase().includes(search.toLowerCase()) ||
      c.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "Semua Status" || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleApprove = (id: string) => {
    setClinics(clinics.map((c) => (c.id === id ? { ...c, status: "Aktif" } : c)));
  };

  const handleToggleActive = (id: string) => {
    setClinics(
      clinics.map((c) =>
        c.id === id ? { ...c, status: c.status === "Aktif" ? "Nonaktif" : "Aktif" } : c
      )
    );
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClinic.name) return;
    setClinics([
      {
        id: `REG-KL-2025-${Math.floor(100 + Math.random() * 900)}`,
        name: newClinic.name,
        doc: newClinic.doc || "drh. Penanggung Jawab",
        city: newClinic.city || "Kota Baru",
        address: newClinic.address || "Alamat Klinik",
        date: "Hari Ini",
        staff: "1 Dokter • 2 Pegawai",
        status: "Aktif",
      },
      ...clinics,
    ]);
    setModalOpen(false);
    setNewClinic({ name: "", doc: "", city: "", address: "" });
  };

  return (
    <AppLayout
      title="Pendaftaran & Klinik Mitra"
      role="super-admin"
      roleName="Super Admin"
      userName="Dina Maharani"
      userInitial="DM"
      active="clinics"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">MANAJEMEN MITRA</span>
          <h1>Pendaftaran &amp; Pengelolaan Klinik</h1>
          <p>Kelola verifikasi pendaftaran mitra klinik baru, aktivasi, dan penonaktifan klinik terdaftar.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-outline" onClick={() => window.print()}>
            <Icon name="printer" size={15} /> Ekspor Data
          </button>
          <button type="button" className="btn btn-primary" onClick={() => setModalOpen(true)}>
            <Icon name="plus" size={15} /> Tambah Klinik Manual
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="toolbar">
        <div className="search-field">
          <Icon name="search" size={15} className="search-icon" />
          <input
            type="text"
            className="control"
            placeholder="Cari nama klinik, nomor izin, kota..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="control w-auto"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option>Semua Status</option>
          <option>Menunggu</option>
          <option>Aktif</option>
          <option>Nonaktif</option>
        </select>
      </div>

      {/* Clinics Table */}
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID &amp; Nama Klinik</th>
                <th>Penanggung Jawab</th>
                <th>Kota &amp; Alamat</th>
                <th>Tanggal Daftar</th>
                <th>Dokter &amp; Pegawai</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((clinic) => (
                <tr key={clinic.id}>
                  <td>
                    <b>{clinic.name}</b>
                    <small className="text-[#758783] block">No. Registrasi: {clinic.id}</small>
                  </td>
                  <td>{clinic.doc}</td>
                  <td>
                    <span>{clinic.city}</span>
                    <small className="text-[#758783] block">{clinic.address}</small>
                  </td>
                  <td>{clinic.date}</td>
                  <td>{clinic.staff}</td>
                  <td>
                    <Badge value={clinic.status} />
                  </td>
                  <td>
                    <div className="row-actions flex gap-1">
                      {clinic.status === "Menunggu" ? (
                        <button
                          type="button"
                          className="btn btn-primary sm"
                          onClick={() => handleApprove(clinic.id)}
                        >
                          Setujui
                        </button>
                      ) : (
                        <button
                          type="button"
                          className={`btn ${clinic.status === "Aktif" ? "btn-secondary" : "btn-primary"} sm`}
                          onClick={() => handleToggleActive(clinic.id)}
                        >
                          {clinic.status === "Aktif" ? "Nonaktifkan" : "Aktifkan"}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Tambah Klinik */}
      {modalOpen && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <div className="modal-head">
              <h2>Tambah Mitra Klinik Baru</h2>
              <button
                type="button"
                className="btn btn-secondary btn-icon"
                onClick={() => setModalOpen(false)}
              >
                <Icon name="close" size={16} />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="field">
                <label>Nama Klinik Hewan</label>
                <input
                  type="text"
                  className="control"
                  placeholder="Contoh: Klinik Satwa Bahagia"
                  value={newClinic.name}
                  onChange={(e) => setNewClinic({ ...newClinic, name: e.target.value })}
                  required
                />
              </div>
              <div className="field">
                <label>Dokter Penanggung Jawab</label>
                <input
                  type="text"
                  className="control"
                  placeholder="Contoh: drh. Maya Kusuma"
                  value={newClinic.doc}
                  onChange={(e) => setNewClinic({ ...newClinic, doc: e.target.value })}
                  required
                />
              </div>
              <div className="field-grid">
                <div className="field">
                  <label>Kota</label>
                  <input
                    type="text"
                    className="control"
                    placeholder="Contoh: Surabaya"
                    value={newClinic.city}
                    onChange={(e) => setNewClinic({ ...newClinic, city: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Alamat Lengkap</label>
                  <input
                    type="text"
                    className="control"
                    placeholder="Contoh: Jl. Diponegoro No. 10"
                    value={newClinic.address}
                    onChange={(e) => setNewClinic({ ...newClinic, address: e.target.value })}
                  />
                </div>
              </div>
              <div className="modal-foot">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setModalOpen(false)}
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  Simpan &amp; Daftarkan Klinik
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}

