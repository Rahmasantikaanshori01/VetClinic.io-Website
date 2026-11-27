"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import Logo from "./Logo";

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  url: string;
  badge?: string;
}

export interface NavGroup {
  title?: string;
  items: NavItem[];
}

interface AppLayoutProps {
  title?: string;
  role: "super-admin" | "admin-klinik" | "dokter" | "paramedis" | "resepsionis" | "apoteker" | "kasir";
  roleName?: string;
  userName?: string;
  userInitial?: string;
  active?: string;
  navGroups?: NavGroup[];
  notificationCount?: number;
  children: React.ReactNode;
}

const defaultProfiles: Record<string, { name: string; initial: string; role: string }> = {
  "super-admin": { name: "Dina Maharani", initial: "DM", role: "Super Admin" },
  "admin-klinik": { name: "drh. Hendra Wijaya", initial: "HW", role: "Admin Klinik" },
  dokter: { name: "drh. Andi Pratama, M.Si.", initial: "AP", role: "Dokter Hewan" },
  paramedis: { name: "Siti Rahmawati, A.Md.Vet.", initial: "SR", role: "Paramedis Veteriner" },
  resepsionis: { name: "Siti Nurhaliza", initial: "SN", role: "Front Desk / Resepsionis" },
  apoteker: { name: "apt. Farhan Pratama, S.Farm.", initial: "FP", role: "Apoteker Penanggung Jawab" },
  kasir: { name: "Dewi Anggraini", initial: "DA", role: "Kasir / Billing Staff" },
};

const defaultNavs: Record<string, NavGroup[]> = {
  "super-admin": [
    {
      title: "Menu Utama",
      items: [
        { id: "dashboard", label: "Dashboard", icon: "dashboard", url: "/super-admin/dashboard" },
        { id: "clinics", label: "Kelola Klinik", icon: "clinics", url: "/super-admin/clinics" },
        { id: "users", label: "Kelola Pengguna", icon: "users", url: "/super-admin/users" },
        { id: "audit-logs", label: "Audit Log", icon: "security", url: "/super-admin/audit-logs" },
        { id: "reports", label: "Laporan Global", icon: "reports", url: "/super-admin/reports" },
        { id: "settings", label: "Pengaturan Platform", icon: "settings", url: "/super-admin/settings" },
      ],
    },
  ],
  "admin-klinik": [
    {
      title: "Menu Utama",
      items: [
        { id: "dashboard", label: "Dashboard", icon: "dashboard", url: "/admin-klinik/dashboard" },
        { id: "staff", label: "Manajemen Staf", icon: "users", url: "/admin-klinik/staff" },
        { id: "schedules", label: "Jadwal & Jam Kerja", icon: "schedules", url: "/admin-klinik/schedules" },
        { id: "services", label: "Layanan & Tarif", icon: "appointments", url: "/admin-klinik/services" },
        { id: "inventory", label: "Inventori & Obat", icon: "pill", url: "/admin-klinik/inventory" },
        { id: "appointments", label: "Antrean & Kunjungan", icon: "clock", url: "/admin-klinik/appointments" },
        { id: "doctors", label: "Data Dokter", icon: "doctors", url: "/admin-klinik/doctors" },
        { id: "reports", label: "Laporan Klinik", icon: "reports", url: "/admin-klinik/reports" },
        { id: "settings", label: "Pengaturan Klinik", icon: "settings", url: "/admin-klinik/settings" },
      ],
    },
  ],
  dokter: [
    {
      title: "Ruang Praktik",
      items: [
        { id: "dashboard", label: "Dashboard", icon: "dashboard", url: "/dokter/dashboard" },
        { id: "patients", label: "Data Pasien", icon: "paw", url: "/dokter/patients" },
        { id: "queue", label: "Jadwal & Antrean", icon: "calendar", url: "/dokter/queue" },
        { id: "records", label: "Rekam Medis", icon: "file", url: "/dokter/records" },
        { id: "exam", label: "Pemeriksaan Baru", icon: "plus", url: "/dokter/records/exam" },
        { id: "anatomy", label: "Peta Anatomi Hewan", icon: "scan", url: "/dokter/anatomy" },
        { id: "visits", label: "Riwayat Kunjungan", icon: "clock", url: "/dokter/visits" },
        { id: "timeline", label: "Timeline Kesehatan", icon: "activity", url: "/dokter/timeline" },
        { id: "reports", label: "Laporan Klinis", icon: "reports", url: "/dokter/reports" },
        { id: "settings", label: "Pengaturan", icon: "settings", url: "/dokter/settings" },
      ],
    },
  ],
  paramedis: [
    {
      title: "Triage Paramedis",
      items: [
        { id: "dashboard", label: "Dashboard", icon: "dashboard", url: "/paramedis/dashboard" },
        { id: "triage", label: "Antrean Triage", icon: "activity", url: "/paramedis/triage", badge: "3" },
        { id: "patients", label: "Data Pasien", icon: "paw", url: "/paramedis/patients" },
        { id: "records", label: "Riwayat Triage", icon: "file", url: "/paramedis/records" },
        { id: "settings", label: "Pengaturan", icon: "settings", url: "/paramedis/settings" },
      ],
    },
  ],
  resepsionis: [
    {
      title: "Front Desk",
      items: [
        { id: "dashboard", label: "Dashboard", icon: "dashboard", url: "/resepsionis/dashboard" },
        { id: "patients", label: "Data Pasien", icon: "paw", url: "/resepsionis/patients" },
        { id: "register", label: "Pendaftaran Pasien", icon: "plus", url: "/resepsionis/register" },
        { id: "scanner", label: "QR Scanner Kedatangan", icon: "scan", url: "/resepsionis/scanner" },
        { id: "barcode", label: "Cetak Barcode Kalung", icon: "barcode", url: "/resepsionis/barcode" },
        { id: "queue", label: "Jadwal & Antrean", icon: "calendar", url: "/resepsionis/queue" },
        { id: "history", label: "Riwayat Pendaftaran", icon: "history", url: "/resepsionis/history" },
        { id: "scan-history", label: "Riwayat QR Scan", icon: "scan", url: "/resepsionis/scan-history" },
        { id: "reports", label: "Laporan Operasional", icon: "reports", url: "/resepsionis/reports" },
        { id: "settings", label: "Pengaturan", icon: "settings", url: "/resepsionis/settings" },
      ],
    },
  ],
  apoteker: [
    {
      title: "Instalasi Farmasi",
      items: [
        { id: "dashboard", label: "Dashboard", icon: "dashboard", url: "/apoteker/dashboard" },
        { id: "prescriptions", label: "Resep Digital", icon: "file", url: "/apoteker/prescriptions", badge: "3" },
        { id: "stock", label: "Manajemen Stok", icon: "package", url: "/apoteker/stock" },
        { id: "stock-add", label: "Penerimaan Stok", icon: "plus", url: "/apoteker/stock/add" },
        { id: "movements", label: "Kartu Mutasi Stok", icon: "history", url: "/apoteker/stock/movements" },
        { id: "risk", label: "Risiko & Kedaluwarsa", icon: "shield", url: "/apoteker/stock/risk" },
        { id: "reports", label: "Laporan Farmasi", icon: "reports", url: "/apoteker/reports" },
        { id: "settings", label: "Pengaturan Farmasi", icon: "settings", url: "/apoteker/settings" },
      ],
    },
  ],
  kasir: [
    {
      title: "Billing & Kasir",
      items: [
        { id: "dashboard", label: "Dashboard", icon: "dashboard", url: "/kasir/dashboard" },
        { id: "transactions", label: "Transaksi Kasir", icon: "receipt", url: "/kasir/transactions", badge: "3" },
        { id: "transaction-new", label: "Buat Tagihan Baru", icon: "plus", url: "/kasir/transactions/new" },
        { id: "history", label: "Riwayat Transaksi", icon: "history", url: "/kasir/history" },
        { id: "reports", label: "Laporan Kas Harian", icon: "reports", url: "/kasir/reports" },
        { id: "settings", label: "Pengaturan Kasir", icon: "settings", url: "/kasir/settings" },
      ],
    },
  ],
};

const loginRoutes: Record<string, string> = {
  "super-admin": "/super-admin/login",
  "admin-klinik": "/login/admin-klinik",
  dokter: "/login/dokter",
  paramedis: "/login/paramedis",
  resepsionis: "/login/resepsionis",
  apoteker: "/login/apoteker",
  kasir: "/login/kasir",
};

export default function AppLayout({
  title = "Dashboard",
  role,
  roleName,
  userName,
  userInitial,
  active = "dashboard",
  navGroups,
  notificationCount = 3,
  children,
}: AppLayoutProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const profile = defaultProfiles[role] || { name: "Pengguna", initial: "VC", role: "Pengguna" };
  const resolvedRoleName = roleName || profile.role;
  const resolvedUserName = userName || profile.name;
  const resolvedUserInitial = userInitial || profile.initial;
  const resolvedNavGroups = navGroups || defaultNavs[role] || [];
  const logoutUrl = loginRoutes[role] || "/";

  return (
    <div className={`app-shell ${collapsed ? "sidebar-collapsed" : ""}`}>
      {/* Drawer Backdrop for Mobile */}
      {mobileDrawerOpen && (
        <div
          className="drawer-backdrop fixed inset-0 bg-[#193230]/40 z-35 md:hidden"
          onClick={() => setMobileDrawerOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`sidebar ${collapsed ? "collapsed" : ""} ${mobileDrawerOpen ? "open" : ""}`}>
        <div className="side-head">
          <Logo tagline={resolvedRoleName} href={`/${role}/dashboard`} compact={collapsed} />
          <button
            type="button"
            className="collapse-btn hidden md:grid"
            title={collapsed ? "Perluas Sidebar" : "Ciutkan Sidebar"}
            onClick={() => setCollapsed(!collapsed)}
          >
            <Icon name="menu" size={16} />
          </button>
        </div>

        <nav className="side-nav">
          {resolvedNavGroups.map((group, gIdx) => (
            <div key={gIdx} className="nav-group">
              {group.title && !collapsed && <span className="nav-group-title">{group.title}</span>}
              {group.items.map((item) => {
                const isActive =
                  active === item.id ||
                  pathname === item.url ||
                  (item.url !== `/${role}/dashboard` && pathname.startsWith(item.url));

                return (
                  <Link
                    key={item.id}
                    href={item.url}
                    className={`nav-item ${isActive ? "active" : ""}`}
                    onClick={() => setMobileDrawerOpen(false)}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon name={item.icon || "dashboard"} size={16} />
                    {!collapsed && <span>{item.label}</span>}
                    {!collapsed && item.badge && <em>{item.badge}</em>}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="side-footer">
          <div className="avatar">{resolvedUserInitial}</div>
          {!collapsed && (
            <div>
              <strong>{resolvedUserName}</strong>
              <span>{resolvedRoleName}</span>
            </div>
          )}
          <Link
            href={logoutUrl}
            className="btn btn-secondary"
            style={{ fontSize: "11px", padding: "6px 8px", marginLeft: "auto" }}
            title="Keluar / Ganti Akun"
          >
            <Icon name="logout" size={15} />
            {!collapsed && <span>Keluar</span>}
          </Link>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <div className="app-main">
        {/* Topbar Header */}
        <header className="topbar">
          <button
            type="button"
            className="mobile-menu-btn md:hidden icon-btn"
            onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
            title="Menu Navigasi"
          >
            <Icon name="menu" size={18} />
          </button>

          <div className="breadcrumb hidden sm:flex items-center gap-1.5">
            <Link href="/" className="hover:text-[#236b63] transition-colors">
              VetClinic.io
            </Link>
            <Icon name="chevron-right" size={13} className="text-[#858c88]" />
            <span className="capitalize">{role.replace("-", " ")}</span>
            <Icon name="chevron-right" size={13} className="text-[#858c88]" />
            <strong className="text-[#174f49] font-semibold">{title}</strong>
          </div>

          {/* Quick Search */}
          <div className="global-search">
            <Icon name="search" size={15} />
            <input
              type="text"
              placeholder={`Cari di ${resolvedRoleName}...`}
            />
          </div>

          <Link
            href="/"
            className="btn btn-secondary text-xs px-2.5 py-1.5 hidden sm:inline-flex items-center gap-1"
            title="Navigasi Preview Menu Utama"
          >
            <Icon name="home" size={14} />
            <span>Preview Menu</span>
          </Link>

          {/* Notification Bell with Dropdown */}
          <div className="relative">
            <button
              type="button"
              className="icon-btn"
              title="Notifikasi"
              onClick={() => {
                setNotifDropdownOpen(!notifDropdownOpen);
                setUserDropdownOpen(false);
              }}
            >
              <Icon name="bell" size={17} />
              {notificationCount > 0 && <i>{notificationCount}</i>}
            </button>

            {notifDropdownOpen && (
              <div
                className="dropdown-menu"
                style={{ width: "300px", right: 0 }}
                tabIndex={0}
              >
                <div className="flex items-center justify-between pb-2 border-b border-[#e7e9e5] mb-2 px-2">
                  <strong className="text-xs text-[#174f49]">Pemberitahuan ({notificationCount})</strong>
                  <button
                    type="button"
                    className="text-[10px] text-[#236b63] hover:underline"
                    onClick={() => setNotifDropdownOpen(false)}
                  >
                    Tutup
                  </button>
                </div>
                <div className="space-y-1.5 max-h-60 overflow-y-auto px-1">
                  <div className="p-2 rounded-lg bg-[#f7f9f8] hover:bg-[#eff4f1] transition-colors text-left">
                    <p className="font-semibold text-xs text-[#174f49]">Pasien Milo (Kucing) Tiba</p>
                    <span className="text-[10px] text-[#758783]">Baru saja • Triage awal selesai</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#f7f9f8] hover:bg-[#eff4f1] transition-colors text-left">
                    <p className="font-semibold text-xs text-[#174f49]">Pemberitahuan Stok Obat</p>
                    <span className="text-[10px] text-[#758783]">15 menit lalu • Amoxicillin sisa 5 botol</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#f7f9f8] hover:bg-[#eff4f1] transition-colors text-left">
                    <p className="font-semibold text-xs text-[#174f49]">Antrean #A-04 Menunggu</p>
                    <span className="text-[10px] text-[#758783]">30 menit lalu • Ruang Pemeriksaan 1</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Dropdown */}
          <div className="relative">
            <button
              type="button"
              className="top-profile-trigger"
              onClick={() => {
                setUserDropdownOpen(!userDropdownOpen);
                setNotifDropdownOpen(false);
              }}
            >
              <div className="avatar">{resolvedUserInitial}</div>
              <div className="hidden sm:block">
                <strong>{resolvedUserName}</strong>
                <small>{resolvedRoleName}</small>
              </div>
              <Icon name="chevron-down" size={13} className="text-[#858c88]" />
            </button>

            {userDropdownOpen && (
              <div className="dropdown-menu">
                <div className="px-2 py-1.5 border-b border-[#e7e9e5] mb-1">
                  <strong className="text-xs text-[#174f49] block truncate">{resolvedUserName}</strong>
                  <small className="text-[10px] text-[#758783] block">{resolvedRoleName}</small>
                </div>
                <Link href={`/${role}/profile`} onClick={() => setUserDropdownOpen(false)}>
                  <Icon name="profile" size={14} /> <span>Profil Saya</span>
                </Link>
                <Link href={`/${role}/settings`} onClick={() => setUserDropdownOpen(false)}>
                  <Icon name="settings" size={14} /> <span>Pengaturan</span>
                </Link>
                <hr className="my-1 border-t border-[#e7e9e5]" />
                <Link href="/" className="text-[#236b63]" onClick={() => setUserDropdownOpen(false)}>
                  <Icon name="home" size={14} /> <span>Preview Menu</span>
                </Link>
                <Link href={logoutUrl} className="danger-item" onClick={() => setUserDropdownOpen(false)}>
                  <Icon name="logout" size={14} /> <span>Keluar</span>
                </Link>
              </div>
            )}
          </div>
        </header>

        {/* Page Inner Content */}
        <main className="page-wrap">{children}</main>
      </div>
    </div>
  );
}
