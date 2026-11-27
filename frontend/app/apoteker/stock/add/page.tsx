"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";

export default function ApotekerStockAddPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Antibiotik");
  const [batch, setBatch] = useState("");
  const [qty, setQty] = useState(10);
  const [exp, setExp] = useState("");
  const [supplier, setSupplier] = useState("PT Medika Satwa Nusantara");
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => {
      router.push("/apoteker/stock");
    }, 1500);
  };

  return (
    <AppLayout
      title="Penerimaan Stok"
      role="apoteker"
      roleName="Apoteker Penanggung Jawab"
      userName="apt. Farhan Pratama, S.Farm."
      userInitial="FP"
      active="stock-add"
    >
      <div className="mb-4">
        <Link href="/apoteker/stock" className="text-xs text-[#236b63] font-bold inline-flex items-center gap-1">
          <Icon name="arrow-left" size={13} /> Kembali ke Stok Obat
        </Link>
      </div>

      <div className="page-header">
        <div>
          <span className="eyebrow">INPUT LOGISTIK FARMASI</span>
          <h1>Formulir Penerimaan Stok Obat Baru</h1>
          <p>Catat nomor faktur supplier, nomor batch pabrik, dan tanggal kedaluwarsa fisik.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="card p-6 space-y-4 max-w-2xl">
        <div className="field">
          <label>Nama Obat / Sediaan Farmasi *</label>
          <input
            type="text"
            className="control"
            placeholder="Contoh: Surolan Otic Drops 15ml"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="field-grid">
          <div className="field">
            <label>Kategori Farmakologi</label>
            <select className="control" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Antibiotik</option>
              <option>Antiparasit</option>
              <option>Antiinflamasi</option>
              <option>Antijamur</option>
              <option>Vaksin</option>
              <option>Suplemen / Vitamin</option>
            </select>
          </div>

          <div className="field">
            <label>Jumlah Penerimaan (Unit) *</label>
            <input
              type="number"
              className="control"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              min={1}
              required
            />
          </div>
        </div>

        <div className="field-grid">
          <div className="field">
            <label>Nomor Batch Pabrik *</label>
            <input
              type="text"
              className="control font-mono"
              placeholder="Contoh: BTH-2025-998"
              value={batch}
              onChange={(e) => setBatch(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label>Tanggal Kedaluwarsa (Exp Date) *</label>
            <input
              type="date"
              className="control"
              value={exp}
              onChange={(e) => setExp(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="field">
          <label>Distributor / Supplier Obat</label>
          <input
            type="text"
            className="control"
            value={supplier}
            onChange={(e) => setSupplier(e.target.value)}
          />
        </div>

        {saved && (
          <div className="p-3 bg-[#e1eee7] text-[#236b63] rounded-lg text-xs font-bold text-center">
            ✓ Stok Baru Berhasil Ditambahkan ke Gudang Farmasi!
          </div>
        )}

        <div className="flex justify-end gap-3 pt-3">
          <Link href="/apoteker/stock" className="btn btn-secondary">
            Batal
          </Link>
          <button type="submit" className="btn btn-primary">
            <Icon name="check" size={15} /> Simpan Penerimaan Stok
          </button>
        </div>
      </form>
    </AppLayout>
  );
}

