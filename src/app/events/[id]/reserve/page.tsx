"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiGet, apiPost } from "@/lib/api";

type Event = {
    id: number;
    title: string;
    description: string;
    date: string; // LocalDateTime を受けるので文字列
    location: string;
    capacity: number;
    organizerId: number;
  };

type Reservation = {
    id: number;
    eventId: number;
    userId: number;
    createdAt: string;
  };

export default function ReservePage() {
  const { id } = useParams(); // URL の [id] を取得
  const router = useRouter();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string>("");

  // イベントの取得
  useEffect(() => {
    if (!id) return;

    async function fetchEvent() {
      try {
        const data = await apiGet<Event>(`/events/${id}`);
        setEvent(data);
      } catch (err) {
        console.error(err);
        setMessage("イベント情報の取得に失敗しました");
      } finally {
        setLoading(false);
      }
    }
    fetchEvent();
  }, [id]);

  if (!event) {
    return <div className="p-6">読み込み中...</div>;
  }

  const handleReserve = async () => {
    try {
      const userStr = localStorage.getItem("user");
      if (!userStr) throw new Error("未ログインのため予約できません");
      const user = JSON.parse(userStr);

      const reservation: Partial<Reservation> = {
        userId: user.id,
        eventId: event.id,
      };

      const res = await apiPost<Reservation>("/reservations", reservation);
      console.log("予約成功", res);

      // 完了ページへ遷移（またはメッセージ表示）
      router.push(`/events/${event.id}/reserve/complete`);
    } catch (err) {
      console.error(err);
      setMessage("予約に失敗しました");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">イベント予約</h1>

      <div className="p-4 border rounded shadow mb-4">
        <h2 className="text-xl font-semibold">{event.title}</h2>
        <p className="text-gray-600">{event.description}</p>
        <p className="text-sm text-gray-500 mt-2">
          {new Date(event.date).toLocaleString()} @ {event.location}
        </p>
      </div>

      <button
        onClick={handleReserve}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        予約する
      </button>
    </div>
  );
}
