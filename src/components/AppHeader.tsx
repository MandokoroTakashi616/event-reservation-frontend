"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";

export default function AppHeader() {
  const pathname = usePathname();
  if (pathname === "/login" || pathname.startsWith("/admin")) return null;

  return (
    <header className="w-full border-b bg-white">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3">
        <Link href="/" className="font-semibold">Event Reservation</Link>
        <LogoutButton className="bg-gray-800 text-white px-3 py-1.5 rounded hover:bg-gray-900" />
      </div>
    </header>
  );
}
