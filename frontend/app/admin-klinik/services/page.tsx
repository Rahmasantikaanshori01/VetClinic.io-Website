"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const initialServices = [
  { id: 1, name: "Pemeriksaan Umum (Konsultasi Dokter)", category: "Klinis", price: 85000, duration: "20 mnt", status: "Aktif" },
  { id: 2, name: "Vaksinasi Rabies (Kucing / Anjing)", category: "Preventif", price: 120000, duration: "15 mnt", status: "Aktif" },
  { id: 3, name: "Vaksinasi Tricat / Feline Core", category: "Preventif", price: 180000, duration: "15 mnt", status: "Aktif" },
  { id: 4, name: "Grooming Sehat & Potong Kuku", category: "Grooming", price: 95000, duration: "45 mnt", status: "Aktif" },
  { id: 5, name: "Sterilisasi Kucing Jantan (Kastrasi)", category: "Bedah", price: 450000, duration: "60 mnt", status: "Aktif" },
  { id: 6, name: "Pembersihan Karang Gigi (Scaling)", category: "Dental", price: 350000, duration: "40 mnt", status: "Aktif" },
];

export default function AdminKlinikServicesPage() {
  const [services, setServices] = useState(initialServices);
  const [modalOpen, setModalOpen] = useState(false);
  const [newService, setNewService] = useState({ name: "", category: "Klinis", price: 100000, duration: "30 mnt" });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newService.name) return;
    setServices([
      ...services,
      {
        id: services.length + 1,
        name: newService.name,
        category: newService.category,
        price: Number(newService.price),
        duration: newService.duration,
        status: "Aktif",
      },
    ]);
    setModalOpen(false);
    setNewService({ name: "", category: "Klinis", price: 100000, duration: "30 mnt" });
  };

  return (
    <AppLayout
      title="Layanan & Tarif"
      role="admin-klinik"
      roleName="Admin Klinik"
      userName="drh. Hendra Wijaya"
      userInitial="HW"
      active="services"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">KATALOG KLINIK</span>
          <h1>Layanan &amp; Tarif Master</h1>
          <p>Daftar layanan medis, bedah, grooming, dan tarif standar yang berlaku pada kasir klinik.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-primary" onClick={() => setModalOpen(true)}>
            <Icon name="plus" size={15} /> Tambah Layanan Baru
          </button>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nama Layanan</th>
                <th>Kategori</th>
                <th>Estimasi Durasi</th>
                <th>Tarif Dasar</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {services.map((srv) => (
                <tr key={srv.id}>
                  <td>
                    <b>{srv.name}</b>
                  </td>
                  <td>
                    <Badge tone="lavender">{srv.category}</Badge>
                  </td>
                  <td>{srv.duration}</td>
                  <td>
                    <b className="text-[#236b63]">Rp {srv.price.toLocaleString("id-ID")}</b>
                  </td>
                  <td>
                    <Badge value={srv.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <div className="modal-head">
              <h2>Tambah Layanan &amp; Tarif</h2>
              <button
                type="button"
                className="btn btn-secondary btn-icon"
                onClick={() => setModalOpen(false)}
              >
                <Icon name="close" size={16} />
              </button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="field">
                <label>Nama Layanan</label>
                <input
                  type="text"
                  className="control"
                  placeholder="Contoh: USG Abdomen Hewan"
                  value={newService.name}
                  onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                  required
                />
              </div>
              <div className="field-grid">
                <div className="field">
                  <label>Kategori</label>
                  <select
                    className="control"
                    value={newService.category}
                    onChange={(e) => setNewService({ ...newService, category: e.target.value })}
                  >
                    <option>Klinis</option>
                    <option>Preventif</option>
                    <option>Bedah</option>
                    <option>Dental</option>
                    <option>Grooming</option>
                  </select>
                </div>
                <div className="field">
                  <label>Tarif (Rp)</label>
                  <input
                    type="number"
                    className="control"
                    value={newService.price}
                    onChange={(e) => setNewService({ ...newService, price: Number(e.target.value) })}
                    required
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
                  Simpan Layanan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}

