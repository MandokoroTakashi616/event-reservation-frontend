// app/admin/events/page.tsx
"use client";

import { useEffect, useState } from "react";
import { apiGet } from "@/lib/api";
import Link from "next/link";

export default function AdminEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  interface Event {
    id: number;
    title: string;
    description: string;
    date: string; // ISO文字列
    location: string;
    capacity: number;
    organizerId: number;
  }

  useEffect(() => {
    apiGet<Event[]>("/events")
      .then((data) => setEvents(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">管理者用イベント一覧</h1>
      <Link href="/admin/events/create" className="text-blue-600 hover:underline">
        新規イベント作成
      </Link>
      <table className="w-full border-collapse border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">タイトル</th>
            <th className="border px-4 py-2">日時</th>
            <th className="border px-4 py-2">場所</th>
            <th className="border px-4 py-2">定員</th>
            <th className="border px-4 py-2">操作</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr key={event.id}>
              <td className="border px-4 py-2">{event.id}</td>
              <td className="border px-4 py-2">{event.title}</td>
              <td className="border px-4 py-2">{new Date(event.date).toLocaleString()}</td>
              <td className="border px-4 py-2">{event.location}</td>
              <td className="border px-4 py-2">{event.capacity}</td>
              <td className="border px-4 py-2">
                <Link href={`/admin/events/${event.id}`} className="text-blue-600 hover:underline">
                    詳細
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
