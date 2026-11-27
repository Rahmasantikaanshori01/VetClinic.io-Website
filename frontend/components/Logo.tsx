import React from "react";
import Link from "next/link";
import Icon from "./Icon";

interface LogoProps {
  tagline?: string;
  compact?: boolean;
  href?: string;
  className?: string;
}

export default function Logo({
  tagline = "Portal Manajemen Klinik",
  compact = false,
  href = "/",
  className = "",
}: LogoProps) {
  return (
    <Link href={href} className={`logo text-decoration-none ${className}`}>
      <div className="logo-mark">
        <Icon name="paw" size={compact ? 18 : 20} />
      </div>
      {!compact && (
        <div className="logo-text">
          <b>
            VetClinic<span>.io</span>
          </b>
          {tagline && <small>{tagline}</small>}
        </div>
      )}
    </Link>
  );
}

