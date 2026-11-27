import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#f7f7f2] text-[#263331]">
      <div className="card max-w-md w-full p-8 text-center space-y-4 bg-white rounded-2xl shadow-sm border border-[#e7e9e5]">
        <div className="w-16 h-16 rounded-2xl bg-[#dcebe4] text-[#236b63] font-bold text-2xl flex items-center justify-center mx-auto">
          404
        </div>
        <h1 className="text-xl font-bold text-[#263331]">Halaman Tidak Ditemukan</h1>
        <p className="text-xs text-[#858c88]">
          Halaman yang Anda tuju tidak ditemukan atau telah dipindahkan.
        </p>
        <Link
          href="/"
          className="btn btn-primary w-full py-2.5 inline-block text-center rounded-xl bg-[#236b63] text-white font-semibold text-xs"
        >
          Kembali ke Menu Preview
        </Link>
      </div>
    </div>
  );
}
