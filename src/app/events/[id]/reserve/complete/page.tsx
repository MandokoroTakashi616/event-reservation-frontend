"use client";

import Link from "next/link";

export default function ReservationCompletePage() {
  return (
    <div className="p-6 max-w-xl mx-auto text-center">
      <h1 className="text-3xl font-bold mb-4 text-green-600">
        予約が完了しました！
      </h1>
      <p className="text-gray-700 mb-6">
        ご予約ありがとうございます。予約一覧から内容をご確認いただけます。
      </p>

      <Link href="/reservations" className="inline-block px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700">
        予約一覧へ
      </Link>
    </div>
  );
}
