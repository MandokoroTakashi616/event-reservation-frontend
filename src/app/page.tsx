"use client";
import { useEffect, useState } from "react";
import { apiGet } from "../lib/api";
import Link from "next/link";

type Event = {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string; 
};

export default function HomePage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const data = await apiGet<Event[]>("/events");
        setEvents(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, []);

  if (loading) return <p>読み込み中...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">イベント一覧</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {events.map((event) => (
          <div key={event.id} className="p-4 border rounded shadow">
            <h2 className="text-xl font-semibold">
              <Link href={`/events/${event.id}`} className="text-blue-600 hover:underline">
                {event.title}
              </Link>
            </h2>
            <p className="text-gray-600">{event.description}</p>
            <p className="text-sm text-gray-500 mt-2">
              {new Date(event.date).toLocaleDateString()} / {event.location}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
