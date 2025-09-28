"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, Users, Home, Menu, X } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* サイドバー */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-gray-800 text-white transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 z-50`}
      >
        <div className="p-6 text-2xl font-bold border-b border-gray-700 flex justify-between items-center">
          管理者画面
          <button
            className="text-gray-300 hover:text-white"
            onClick={() => setIsOpen(false)}
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {/* <li>
              <Link
                href="/admin"
                className="flex items-center gap-2 p-2 rounded hover:bg-gray-700"
                onClick={() => setIsOpen(false)}
              >
                <Home className="w-5 h-5" />
                ダッシュボード
              </Link>
            </li> */}
            <li>
              <Link
                href="/admin/events"
                className="flex items-center gap-2 p-2 rounded hover:bg-gray-700"
                onClick={() => setIsOpen(false)}
              >
                <Calendar className="w-5 h-5" />
                イベント管理
              </Link>
            </li>
            <li>
              <Link
                href="/admin/users"
                className="flex items-center gap-2 p-2 rounded hover:bg-gray-700"
                onClick={() => setIsOpen(false)}
              >
                <Users className="w-5 h-5" />
                ユーザー管理
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      {/* トグルボタン */}
      <div className={`fixed top-4 left-4 z-50 ${isOpen ? "hidden" : ""}`}>
        <button
          className="p-2 bg-gray-400 text-white rounded-md"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* メインコンテンツ */}
      <main className="flex-1 bg-gray-50 p-6">{children}</main>
    </div>
  );
}
