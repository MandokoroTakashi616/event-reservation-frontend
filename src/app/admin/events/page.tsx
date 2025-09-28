// app/admin/events/page.tsx
"use client";

import { useEffect, useState } from "react";
import { apiGet } from "@/lib/api";
import Link from "next/link"
import { useRouter } from "next/navigation";


export default function AdminEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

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
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">イベント管理</h1>
          <button
          onClick={() => router.push("/admin/events/create")}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
          新規作成
          </button>
      </div>
      <table className="table-auto border-collapse border border-gray-300 mx-auto">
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
                <Link href={`/admin/events/${event.id}`} className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600">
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
