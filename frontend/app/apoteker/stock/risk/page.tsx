"use client";

import React from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import Icon from "@/components/Icon";
import Badge from "@/components/Badge";

export default function ApotekerStockRiskPage() {
  return (
    <AppLayout
      title="Risiko & Kedaluwarsa"
      role="apoteker"
      roleName="Apoteker Penanggung Jawab"
      userName="apt. Farhan Pratama, S.Farm."
      userInitial="FP"
      active="risk"
    >
      <div className="page-header">
        <div>
          <span className="eyebrow">DETEKSI DINI LOGISTIK</span>
          <h1>Analisis Risiko Stok &amp; Peringatan Kedaluwarsa</h1>
          <p>Deteksi dini persediaan di bawah batas aman (out of stock) dan obat mendekati expired date (FEFO).</p>
        </div>
        <div className="page-actions">
          <Link href="/apoteker/stock/add" className="btn btn-primary">
            <Icon name="plus" size={15} /> Pesan Stok Baru
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Out of Stock Risk */}
        <div className="card p-6 border-[#fcdada] bg-[#fff5f5] space-y-4">
          <div className="flex items-center justify-between border-b border-[#fed7d7] pb-3">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-[#fed7d7] text-[#c53030] font-bold text-xs grid place-items-center">
                !
              </span>
              <h2 className="text-base font-bold text-[#742a2a]">Stok Kritis Di Bawah Batas Min</h2>
            </div>
            <Badge tone="danger">2 Item Kritis</Badge>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-white rounded-xl border border-[#fed7d7] flex items-center justify-between">
              <div>
                <strong className="text-sm font-bold text-[#174f49] block">Ivermectin Ear Drop 10ml</strong>
                <span className="text-[#758783]">
                  Sisa: <b className="text-[#c53030]">3 Botol</b> • Batas Min: 10 Botol
                </span>
                <p className="text-[11px] text-[#758783] mt-0.5">Prediksi habis: 4 hari ke depan</p>
              </div>
              <Link href="/apoteker/stock/add" className="btn btn-primary sm">
                Order
              </Link>
            </div>

            <div className="p-3 bg-white rounded-xl border border-[#fed7d7] flex items-center justify-between">
              <div>
                <strong className="text-sm font-bold text-[#174f49] block">Amoxicillin Drop 15ml</strong>
                <span className="text-[#758783]">
                  Sisa: <b className="text-[#c53030]">6 Botol</b> • Batas Min: 15 Botol
                </span>
                <p className="text-[11px] text-[#758783] mt-0.5">Laju pemakaian: ~4 botol/minggu</p>
              </div>
              <Link href="/apoteker/stock/add" className="btn btn-primary sm">
                Order
              </Link>
            </div>
          </div>
        </div>

        {/* Expiry Warning */}
        <div className="card p-6 border-[#fef08a] bg-[#fefce8] space-y-4">
          <div className="flex items-center justify-between border-b border-[#fef08a] pb-3">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-[#fef08a] text-[#854d0e] font-bold text-xs grid place-items-center">
                ⏱
              </span>
              <h2 className="text-base font-bold text-[#713f12]">Peringatan Kedaluwarsa (&lt; 60 Hari)</h2>
            </div>
            <Badge tone="yellow">FEFO Alert</Badge>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-white rounded-xl border border-[#fef08a] flex items-center justify-between">
              <div>
                <strong className="text-sm font-bold text-[#174f49] block">Ketoconazole 200mg Tablet</strong>
                <span className="text-[#758783]">Batch: KTC-2023-01 • Sisa: 12 Tablet</span>
                <p className="text-[11px] text-[#854d0e] font-bold mt-0.5">
                  Kedaluwarsa: 15 November 2025 (26 hari lagi)
                </p>
              </div>
              <button
                type="button"
                className="btn btn-secondary sm"
                onClick={() => alert("Obat ditandai prioritas FEFO!")}
              >
                Prioritaskan FEFO
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

