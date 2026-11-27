"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function KasirPaymentPage() {
  const router = useRouter();
  const total = 375000;
  const [method, setMethod] = useState<"qris" | "tunai" | "debit" | "transfer">("qris");
  const [cashReceived, setCashReceived] = useState(400000);
  const [paid, setPaid] = useState(false);

  const change = Math.max(0, cashReceived - total);

  const handleFinish = () => {
    setPaid(true);
    setTimeout(() => {
      router.push("/kasir/receipt");
    }, 1500);
  };

  return (
    <AppLayout
      title="Pembayaran Kasir"
      role="kasir"
      roleName="Kasir / Billing Staff"
      userName="Dewi Anggraini"
      userInitial="DA"
      active="transactions"
    >
      <div className="mb-4">
        <Link href="/kasir/transactions" className="text-xs text-[#236b63] font-bold inline-flex items-center gap-1">
          <Icon name="arrow-left" size={13} /> Kembali ke Daftar Tagihan
        </Link>
      </div>

      <div className="page-header">
        <div>
          <span className="eyebrow">PEMBAYARAN INVOICE • INV-2025-1020</span>
          <h1>Konfirmasi &amp; Pembayaran Kasir</h1>
          <p>Pasien: <b>Milo</b> • Pemilik: <b>Anisa Putri</b></p>
        </div>
        <div className="page-actions">
          <Badge tone="yellow">Menunggu Pembayaran</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="card p-6 lg:col-span-8 space-y-6">
          {/* Amount Box */}
          <div className="p-5 bg-gradient-to-r from-[#e1eee7] to-[#eef5f1] rounded-2xl border border-[#d2e5dc] flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-[#236b63] uppercase tracking-wide">
                Total Tagihan Pasien
              </span>
              <p className="text-3xl font-black text-[#174f49] font-mono mt-0.5">
                Rp {total.toLocaleString("id-ID")}
              </p>
            </div>
            <div className="text-right text-xs text-[#758783]">
              <p>Biaya Jasa: Rp 135.000</p>
              <p>Biaya Obat: Rp 240.000</p>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold text-[#174f49] uppercase tracking-wide">Pilih Metode Pembayaran</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { id: "qris", label: "QRIS Dinamis", icon: "scan" },
                { id: "tunai", label: "Tunai (Cash)", icon: "receipt" },
                { id: "debit", label: "Kartu Debit / EDC", icon: "credit-card" },
                { id: "transfer", label: "Transfer Bank", icon: "building" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`p-3.5 rounded-xl border-2 flex flex-col items-center gap-2 text-xs font-bold transition-all ${
                    method === m.id
                      ? "border-[#236b63] bg-[#e1eee7] text-[#174f49]"
                      : "border-[#e5ebe7] text-[#758783] hover:border-[#ccd6cf]"
                  }`}
                  onClick={() => setMethod(m.id as any)}
                >
                  <Icon name={m.icon} size={22} />
                  <span>{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* QRIS View */}
          {method === "qris" && (
            <div className="p-6 bg-[#f9faf9] rounded-2xl border border-[#e5ebe7] flex flex-col items-center text-center space-y-3">
              <span className="text-xs font-bold text-[#236b63] uppercase bg-white px-3 py-1 rounded-full border border-[#d2e5dc]">
                Scan QRIS Dinamis Pelanggan
              </span>
              <div className="p-4 bg-white rounded-2xl border-2 border-[#174f49] shadow-md flex flex-col items-center">
                <div className="w-44 h-44 bg-[#0f1716] text-white rounded-xl flex items-center justify-center font-mono text-6xl select-none">
                  ▦
                </div>
                <span className="text-[10px] font-mono text-[#758783] mt-2">
                  NMID: ID10202938471 • VetClinic Dago
                </span>
              </div>
              <p className="text-xs text-[#758783]">
                Pelanggan memindai QRIS melalui BCA, Mandiri, GoPay, OVO, atau ShopeePay.
              </p>
            </div>
          )}

          {/* Tunai View */}
          {method === "tunai" && (
            <div className="p-6 bg-[#f9faf9] rounded-2xl border border-[#e5ebe7] space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-[#174f49] block mb-1">Uang Tunai Diterima (Rp)</label>
                  <input
                    type="number"
                    className="control text-base font-bold font-mono"
                    value={cashReceived}
                    onChange={(e) => setCashReceived(Number(e.target.value))}
                    step={10000}
                  />
                  <div className="flex gap-2 mt-2">
                    {[375000, 400000, 500000].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        className="btn btn-secondary sm text-[11px]"
                        onClick={() => setCashReceived(amt)}
                      >
                        Rp {amt.toLocaleString("id-ID")}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-white rounded-xl border border-[#e5ebe7] flex flex-col justify-center">
                  <span className="text-[#758783] block">Uang Kembalian Pelanggan:</span>
                  <strong className="text-2xl font-black text-[#236b63] font-mono mt-1">
                    Rp {change.toLocaleString("id-ID")}
                  </strong>
                </div>
              </div>
            </div>
          )}

          {/* Debit & Transfer Views */}
          {(method === "debit" || method === "transfer") && (
            <div className="p-6 bg-[#f9faf9] rounded-2xl border border-[#e5ebe7] space-y-3 text-xs">
              <div className="field">
                <label className="font-bold text-[#174f49]">Nomor Referensi / Approval Code EDC *</label>
                <input type="text" className="control font-mono" placeholder="Contoh: REF-BCA-981726" defaultValue="REF-EDC-88219" />
              </div>
            </div>
          )}

          {paid && (
            <div className="p-4 bg-[#e1eee7] text-[#236b63] rounded-xl font-bold text-center text-xs">
              ✓ Pembayaran Berhasil Dikonfirmasi! Mengarahkan ke Cetak Struk...
            </div>
          )}

          <div className="flex justify-end gap-3 pt-3 border-t border-[#f0f2ee]">
            <Link href="/kasir/transactions" className="btn btn-secondary">
              Batal
            </Link>
            <button type="button" className="btn btn-primary" onClick={handleFinish}>
              <Icon name="check" size={15} /> Selesaikan Pembayaran &amp; Cetak Struk
            </button>
          </div>
        </div>

        {/* Right Summary */}
        <div className="card p-6 lg:col-span-4 space-y-4 text-xs">
          <h3 className="font-bold text-[#174f49] border-b border-[#f0f2ee] pb-2 text-sm">
            Rincian Item Invoice
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Konsultasi Dokter</span>
              <b>Rp 85.000</b>
            </div>
            <div className="flex justify-between">
              <span>Ear Flushing Telinga</span>
              <b>Rp 50.000</b>
            </div>
            <div className="flex justify-between">
              <span>Ivermectin Ear Drop</span>
              <b>Rp 65.000</b>
            </div>
            <div className="flex justify-between">
              <span>Amoxicillin Drop 15ml</span>
              <b>Rp 45.000</b>
            </div>
            <div className="flex justify-between">
              <span>Nutri-Plus Gel</span>
              <b>Rp 130.000</b>
            </div>
            <hr className="my-2 border-[#f0f2ee]" />
            <div className="flex justify-between text-sm">
              <span className="font-bold text-[#174f49]">Total Akhir:</span>
              <strong className="text-[#236b63] font-bold">Rp {total.toLocaleString("id-ID")}</strong>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

