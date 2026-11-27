import React from "react";

interface BadgeProps {
  tone?: "sage" | "peach" | "lavender" | "yellow" | "gray" | "danger" | "pink" | "blue" | string;
  value?: string | number;
  children?: React.ReactNode;
  className?: string;
}

export default function Badge({
  tone = "sage",
  value,
  children,
  className = "",
}: BadgeProps) {
  const display = value ?? children;
  const valStr = String(display || "").toLowerCase().trim();

  let toneClass = `badge-${tone}`;
  if (
    valStr === "aktif" ||
    valStr === "selesai" ||
    valStr === "berhasil" ||
    valStr === "sudah datang" ||
    valStr === "final" ||
    valStr === "lunas" ||
    valStr === "aman"
  ) {
    toneClass = "badge-sage";
  } else if (
    valStr === "menunggu" ||
    valStr === "terjadwal" ||
    valStr === "draft" ||
    valStr === "sedang disiapkan" ||
    valStr === "diproses"
  ) {
    toneClass = "badge-peach";
  } else if (
    valStr === "diperiksa" ||
    valStr === "dalam proses" ||
    valStr === "siap diserahkan" ||
    valStr === "siap bayar"
  ) {
    toneClass = "badge-lavender";
  } else if (
    valStr === "kontrol" ||
    valStr === "peringatan" ||
    valStr === "perlu klarifikasi" ||
    valStr === "stok menipis"
  ) {
    toneClass = "badge-yellow";
  } else if (valStr === "nonaktif" || valStr === "dibatalkan" || valStr === "batal") {
    toneClass = "badge-gray";
  } else if (
    valStr === "darurat" ||
    valStr === "qr tidak valid" ||
    valStr === "kadaluarsa" ||
    valStr === "gagal"
  ) {
    toneClass = "badge-danger";
  }

  return <span className={`badge ${toneClass} ${className}`}>{display}</span>;
}

