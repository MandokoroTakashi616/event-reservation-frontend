"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton({ className }: { className?: string }) {
  const router = useRouter();

  const handleLogout = () => {
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    } finally {
      router.replace("/login");
    }
  };

  return (
    <button onClick={handleLogout} className={className}>
      ログアウト
    </button>
  );
}
