"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

const initialUsers = [
  { id: 1, name: "Dina Maharani", email: "dina@vetclinic.io", role: "Super Admin", clinic: "Pusat Platform", status: "Aktif", lastActive: "Baru saja" },
  { id: 2, name: "drh. Hendra Wijaya", email: "hendra@vetdago.com", role: "Admin Klinik", clinic: "VetClinic Dago", status: "Aktif", lastActive: "15 menit lalu" },
  { id: 3, name: "drh. Andi Pratama, M.Si.", email: "andi@vetdago.com", role: "Dokter Hewan", clinic: "VetClinic Dago", status: "Aktif", lastActive: "1 jam lalu" },
  { id: 4, name: "Siti Rahmawati, A.Md.Vet.", email: "siti.rahma@vetdago.com", role: "Paramedis", clinic: "VetClinic Dago", status: "Aktif", lastActive: "3 jam lalu" },
  { id: 5, name: "Siti Nurhaliza", email: "nurhaliza@vetdago.com", role: "Resepsionis", clinic: "VetClinic Dago", status: "Aktif", lastActive: "2 jam lalu" },
  { id: 6, name: "apt. Farhan Pratama, S.Farm.", email: "farhan@vetdago.com", role: "Apoteker", clinic: "VetClinic Dago", status: "Aktif", lastActive: "30 menit lalu" },
  { id: 7, name: "Dewi Anggraini", email: "dewi.kasir@vetdago.com", role: "Kasir", clinic: "VetClinic Dago", status: "Aktif", lastActive: "10 menit lalu" },
  { id: 8, name: "drh. Maya Kusuma", email: "maya@petcarekemang.id", role: "Admin Klinik", clinic: "PetCare Kemang", status: "Nonaktif", lastActive: "3 hari lalu" },
];

export default function SuperAdminUsersPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("Semua Role");
  const [users, setUsers] = useState(initialUsers);
  const [modalOpen, setModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", email: "", role: "Dokter Hewan", clinic: "VetClinic Dago" });

  const filtered = users.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.clinic.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "Semua Role" || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const handleToggle = (id: number) => {
    setUsers(
      users.map((u) =>
        u.id === id ? { ...u, status: u.status === "Aktif" ? "Nonaktif" : "Aktif" } : u
      )
    );
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email) return;
    setUsers([
      ...users,
      {
        id: users.length + 1,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        clinic: newUser.clinic,
        status: "Aktif",
        lastActive: "Baru saja",
      },
    ]);
    setModalOpen(false);
    setNewUser({ name: "", email: "", role: "Dokter Hewan", clinic: "VetClinic Dago" });
  };

  return (
    <AppLayout
      title="Manajemen Pengguna"
      role="super-admin"
      roleName="Super Admin"
      userName="Dina Maharani"
      userInitial="DM"
      active="users"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">PENGGUNA PLATFORM</span>
          <h1>Manajemen Pengguna &amp; Hak Akses</h1>
          <p>Kelola seluruh akun platform dan staf klinik terdaftar dalam ekosistem VetClinic.io.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-outline" onClick={() => window.print()}>
            <Icon name="printer" size={15} /> Ekspor
          </button>
          <button type="button" className="btn btn-primary" onClick={() => setModalOpen(true)}>
            <Icon name="plus" size={15} /> Tambah Pengguna
          </button>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-field">
          <Icon name="search" size={15} className="search-icon" />
          <input
            type="text"
            className="control"
            placeholder="Cari nama, email, klinik..."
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
          <option>Super Admin</option>
          <option>Admin Klinik</option>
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
                <th>Pengguna</th>
                <th>Role Sistem</th>
                <th>Afiliasi Klinik</th>
                <th>Aktivitas Terakhir</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id}>
                  <td>
                    <b>{u.name}</b>
                    <small className="text-[#758783] block">{u.email}</small>
                  </td>
                  <td>
                    <Badge tone="lavender">{u.role}</Badge>
                  </td>
                  <td>{u.clinic}</td>
                  <td>{u.lastActive}</td>
                  <td>
                    <Badge value={u.status} />
                  </td>
                  <td>
                    <button
                      type="button"
                      className={`btn ${u.status === "Aktif" ? "btn-secondary" : "btn-primary"} sm`}
                      onClick={() => handleToggle(u.id)}
                    >
                      {u.status === "Aktif" ? "Nonaktifkan" : "Aktifkan"}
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
              <h2>Tambah Pengguna Baru</h2>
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
                <label>Nama Lengkap</label>
                <input
                  type="text"
                  className="control"
                  placeholder="Nama lengkap..."
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  required
                />
              </div>
              <div className="field">
                <label>Email</label>
                <input
                  type="email"
                  className="control"
                  placeholder="email@klinik.com"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  required
                />
              </div>
              <div className="field-grid">
                <div className="field">
                  <label>Role</label>
                  <select
                    className="control"
                    value={newUser.role}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                  >
                    <option>Super Admin</option>
                    <option>Admin Klinik</option>
                    <option>Dokter Hewan</option>
                    <option>Paramedis</option>
                    <option>Resepsionis</option>
                    <option>Apoteker</option>
                    <option>Kasir</option>
                  </select>
                </div>
                <div className="field">
                  <label>Klinik</label>
                  <input
                    type="text"
                    className="control"
                    value={newUser.clinic}
                    onChange={(e) => setNewUser({ ...newUser, clinic: e.target.value })}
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
                  Simpan Pengguna
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}

