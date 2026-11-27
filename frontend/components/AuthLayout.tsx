import React from "react";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="bg-[#f7f7f2] text-[#263331] antialiased min-h-screen">
      {children}
    </div>
  );
}

