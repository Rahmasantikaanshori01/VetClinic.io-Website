"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const initialStaff = [
  { id: 1, name: "drh. Andi Pratama, M.Si.", role: "Dokter Hewan", email: "andi@vetdago.com", phone: "0812-3344-5566", schedule: "Senin - Jumat", status: "Aktif" },
  { id: 2, name: "drh. Maya Kusuma", role: "Dokter Hewan", email: "maya@vetdago.com", phone: "0813-7788-9900", schedule: "Rabu - Minggu", status: "Aktif" },
  { id: 3, name: "Siti Rahmawati, A.Md.Vet.", role: "Paramedis", email: "siti.rahma@vetdago.com", phone: "0815-1122-3344", schedule: "Setiap Hari (Shift)", status: "Aktif" },
  { id: 4, name: "Siti Nurhaliza", role: "Resepsionis", email: "nurhaliza@vetdago.com", phone: "0816-5566-7788", schedule: "Senin - Sabtu", status: "Aktif" },
  { id: 5, name: "apt. Farhan Pratama, S.Farm.", role: "Apoteker", email: "farhan@vetdago.com", phone: "0817-9900-1122", schedule: "Senin - Jumat", status: "Aktif" },
  { id: 6, name: "Dewi Anggraini", role: "Kasir", email: "dewi.kasir@vetdago.com", phone: "0818-4455-6677", schedule: "Senin - Sabtu", status: "Aktif" },
];

export default function AdminKlinikStaffPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("Semua Role");
  const [staff, setStaff] = useState(initialStaff);
  const [modalOpen, setModalOpen] = useState(false);
  const [newStaff, setNewStaff] = useState({ name: "", role: "Dokter Hewan", email: "", phone: "", schedule: "Senin - Jumat" });

  const filtered = staff.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.phone.includes(search);
    const matchRole = roleFilter === "Semua Role" || s.role === roleFilter;
    return matchSearch && matchRole;
  });

  const handleToggle = (id: number) => {
    setStaff(
      staff.map((s) => (s.id === id ? { ...s, status: s.status === "Aktif" ? "Nonaktif" : "Aktif" } : s))
    );
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaff.name || !newStaff.email) return;
    setStaff([
      ...staff,
      {
        id: staff.length + 1,
        name: newStaff.name,
        role: newStaff.role,
        email: newStaff.email,
        phone: newStaff.phone || "0812-0000-0000",
        schedule: newStaff.schedule,
        status: "Aktif",
      },
    ]);
    setModalOpen(false);
    setNewStaff({ name: "", role: "Dokter Hewan", email: "", phone: "", schedule: "Senin - Jumat" });
  };

  return (
    <AppLayout
      title="Pegawai & Role"
      role="admin-klinik"
      roleName="Admin Klinik"
      userName="drh. Hendra Wijaya"
      userInitial="HW"
      active="staff"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">SUMBER DAYA MANUSIA</span>
          <h1>Manajemen Pegawai &amp; Penetapan Role</h1>
          <p>Kelola data pegawai, hak akses peran klinis, dan status aktif staf di klinik Anda.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-primary" onClick={() => setModalOpen(true)}>
            <Icon name="plus" size={15} /> Tambah Pegawai Baru
          </button>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-field">
          <Icon name="search" size={15} className="search-icon" />
          <input
            type="text"
            className="control"
            placeholder="Cari nama pegawai, email, atau kontak..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="control w-auto"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option>Semua Role</option>
          <option>Dokter Hewan</option>
          <option>Paramedis</option>
          <option>Resepsionis</option>
          <option>Apoteker</option>
          <option>Kasir</option>
        </select>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nama Pegawai</th>
                <th>Role / Tugas</th>
                <th>Kontak &amp; Email</th>
                <th>Jadwal Kerja</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td>
                    <b>{s.name}</b>
                    <small className="text-[#758783] block">ID: STF-00{s.id}</small>
                  </td>
                  <td>
                    <Badge tone="lavender">{s.role}</Badge>
                  </td>
                  <td>
                    <span>{s.phone}</span>
                    <small className="text-[#758783] block">{s.email}</small>
                  </td>
                  <td>{s.schedule}</td>
                  <td>
                    <Badge value={s.status} />
                  </td>
                  <td>
                    <button
                      type="button"
                      className={`btn ${s.status === "Aktif" ? "btn-secondary" : "btn-primary"} sm`}
                      onClick={() => handleToggle(s.id)}
                    >
                      {s.status === "Aktif" ? "Nonaktifkan" : "Aktifkan"}
                    </button>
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
              <h2>Tambah Pegawai Baru</h2>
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
                <label>Nama Lengkap &amp; Gelar</label>
                <input
                  type="text"
                  className="control"
                  placeholder="Contoh: drh. Faisal Akbar"
                  value={newStaff.name}
                  onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
                  required
                />
              </div>
              <div className="field-grid">
                <div className="field">
                  <label>Role Klinis / Administrasi</label>
                  <select
                    className="control"
                    value={newStaff.role}
                    onChange={(e) => setNewStaff({ ...newStaff, role: e.target.value })}
                  >
                    <option>Dokter Hewan</option>
                    <option>Paramedis</option>
                    <option>Resepsionis</option>
                    <option>Apoteker</option>
                    <option>Kasir</option>
                  </select>
                </div>
                <div className="field">
                  <label>No. HP / WhatsApp</label>
                  <input
                    type="text"
                    className="control"
                    placeholder="0812-xxxx-xxxx"
                    value={newStaff.phone}
                    onChange={(e) => setNewStaff({ ...newStaff, phone: e.target.value })}
                  />
                </div>
              </div>
              <div className="field">
                <label>Email Akun</label>
                <input
                  type="email"
                  className="control"
                  placeholder="pegawai@vetdago.com"
                  value={newStaff.email}
                  onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })}
                  required
                />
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
                  Simpan Pegawai
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}

