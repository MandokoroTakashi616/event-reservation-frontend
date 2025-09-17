// app/admin/events/[id]/edit/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiGet, apiPut } from "@/lib/api";

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
}

export default function EditEventPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;

  const [event, setEvent] = useState<Event | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      const data = await apiGet<Event>(`/events/${id}`);
      if (data) {
        setEvent(data);
        setTitle(data.title);
        setDescription(data.description);
        setDate(data.date);
      }
    };
    fetchEvent();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const param: Event = {
      id: Number(id),
      title,
      description,
      date,
    };
    try {
      await apiPut(`/events/${id}`, param);
      router.push(`/admin/events/${id}`);
    } catch (err: any) {
      alert("イベントの更新に失敗しました");
    }
  };

  if (!event) return <p>読み込み中...</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">イベント編集</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">タイトル</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded p-2"
            required
          />
        </div>
        <div>
          <label className="block mb-1">説明</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border rounded p-2"
            required
          />
        </div>
        <div>
          <label className="block mb-1">日付</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border rounded p-2"
            required
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          更新
        </button>
      </form>
    </div>
  );
}
