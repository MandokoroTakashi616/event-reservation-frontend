"use client";

import { useEffect, useState } from "react";
import { apiGet } from "@/lib/api";
import { useRouter } from "next/navigation";

type ReservationItem = {
  eventTitle: string;
  eventDate: string; // ISO string
};

export default function UserReservationsPage() {
  const [reservations, setReservations] = useState<ReservationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const router = useRouter();

  const fetchReservations = async () => {
    try {
      const userStr = localStorage.getItem("user");
      if (!userStr) throw new Error("未ログインのため予約を取得できません");
      const user = JSON.parse(userStr);
      const data = await apiGet<ReservationItem[]>(`/reservations?userId=${user.id}`);
      setReservations(data);
    } catch (e: any) {
      setError(e.message || "予約取得に失敗しました");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  if (loading) return <p className="p-6">読み込み中...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-3 py-1.5 border rounded hover:bg-gray-50"
        >
          戻る
        </button>
      </div>
      <h1 className="text-2xl font-bold mb-4">あなたの予約一覧</h1>
      {reservations.length === 0 ? (
        <p>予約はまだありません。</p>
      ) : (
        <table className="table-auto border-collapse border border-gray-300 w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2">イベント名</th>
              <th className="border px-4 py-2">イベント日</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((r, idx) => (
              <tr key={idx}>
                <td className="border px-4 py-2">{r.eventTitle}</td>
                <td className="border px-4 py-2">{new Date(r.eventDate).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
