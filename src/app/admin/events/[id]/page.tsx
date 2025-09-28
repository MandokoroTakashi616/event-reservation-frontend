"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiGet, apiDelete } from "@/lib/api";
import Link from "next/link";

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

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
    async function fetchEvent() {
      try {
        const data = await apiGet<Event>(`/events/${id}`);
        setEvent(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    if (id) fetchEvent();
  }, [id]);

  if (loading) return <p>読み込み中...</p>;
  if (!event) return <p>イベントが見つかりませんでした</p>;

  const handleDelete = async () => {
    if (!confirm("本当に削除しますか？")) return;
    await apiDelete(`/events/${event.id}`);
    router.push("/admin/events");
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{event.title}</h1>
      <p className="text-gray-700 mb-4">{event.description}</p>

      <div className="space-y-2 text-gray-600">
        <p>
          <span className="font-semibold">日時:</span>{" "}
          {new Date(event.date).toLocaleString()}
        </p>
        <p>
          <span className="font-semibold">場所:</span> {event.location}
        </p>
        <p>
          <span className="font-semibold">定員:</span> {event.capacity}人
        </p>
        <p>
          <span className="font-semibold">主催者ID:</span> {event.organizerId}
        </p>
      </div>
      <div className="flex space-x-2">
        <Link href={`/admin/events/${event.id}/edit`}>
          <button className="mt-6 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            編集
          </button>
        </Link>
        <button onClick={handleDelete} className="mt-6 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
          削除
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="mt-6 bg-gray-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          戻る
        </button>
      </div>

    </div>
  );
}
