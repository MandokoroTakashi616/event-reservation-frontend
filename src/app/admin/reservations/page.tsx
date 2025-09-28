"use client";

import { useEffect, useState } from "react";
import { apiGet } from "@/lib/api";

// APIの返却に合わせた型
type AdminReservationItem = {
  userName: string;
  eventTitle: string;
};

export default function AdminReservationsPage() {
  const [reservations, setReservations] = useState<AdminReservationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  const fetchAll = async () => {
    try {
      const data = await apiGet<AdminReservationItem[]>("/reservations/all");
      setReservations(data);
    } catch (e: any) {
      setError(e.message || "予約一覧の取得に失敗しました");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  if (loading) return <p className="p-6">読み込み中...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">予約一覧（管理）</h1>
      </div>
      {reservations.length === 0 ? (
        <p>予約はありません。</p>
      ) : (
        <table className="table-auto border-collapse border border-gray-300 w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2">ユーザー名</th>
              <th className="border px-4 py-2">イベント名</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((r, idx) => (
              <tr key={idx}>
                <td className="border px-4 py-2">{r.userName}</td>
                <td className="border px-4 py-2">{r.eventTitle}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
